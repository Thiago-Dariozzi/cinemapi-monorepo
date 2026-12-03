using Application.DTOs.Screens;
using Application.Services;
using CinemAPI.Tests.Fakes;
using Domain.Entities;

namespace CinemAPI.Tests.Application.Services;

[Trait("Category", "Unit")]
public sealed class ScreenServiceTests
{
    private static readonly DateTime Now = new(2026, 11, 1, 12, 0, 0);
    private static readonly CancellationToken Ct = CancellationToken.None;

    private readonly FakeMovieRepository _movies = new();
    private readonly FakeScreenRepository _screens = new();
    private readonly FakeShowtimeRepository _showtimes;
    private readonly FakePurchaseRepository _purchases;
    private readonly FakeUnitOfWork _unitOfWork = new();
    private readonly ScreenService _sut;

    // 10 rows (A–J) × 12 seats.
    private readonly Screen _screen = new() { Id = Guid.NewGuid(), Name = "Sala 1", Rows = 10, SeatsPerRow = 12 };

    public ScreenServiceTests()
    {
        _showtimes = new FakeShowtimeRepository(_movies);
        _purchases = new FakePurchaseRepository(_showtimes, _movies, _screens, new FakeUserRepository());
        _screens.Seed(_screen);
        _sut = new ScreenService(_screens, _showtimes, new FakeTicketRepository(_purchases, _showtimes), new FixedTimeProvider(Now), _unitOfWork);
    }

    [Fact]
    public async Task Create_SavesRowsAndSeatsPerRow_AndCalculatesCapacity()
    {
        var created = await _sut.CreateAsync(new CreateScreenRequest("Sala 2", 8, 15), Ct);

        Assert.Equal((8, 15, 120), (created.Rows, created.SeatsPerRow, created.Capacity));
    }

    [Theory]
    [InlineData(9, 12)]  // row J goes away
    [InlineData(10, 11)]  // seat 12 goes away
    public async Task Update_ShrinkingOverASoldSeatOfAFutureShowtime_FailsConflict(int rows, int seatsPerRow)
    {
        SeedSoldSeat(Now.AddDays(1), row: 10, number: 12);

        ResultAssert.Fails(await _sut.UpdateAsync(_screen.Id, new UpdateScreenRequest("Sala 1", rows, seatsPerRow), Ct), 409);
        Assert.Equal((10, 12), (_screen.Rows, _screen.SeatsPerRow));
    }

    [Fact]
    public async Task Update_ShrinkingWhenOnlyPastShowtimesUsedThoseSeats_IsAllowed()
    {
        SeedSoldSeat(Now.AddDays(-1), row: 10, number: 12);

        ResultAssert.Succeeds(await _sut.UpdateAsync(_screen.Id, new UpdateScreenRequest("Sala 1", 5, 5), Ct));

        Assert.Equal((5, 5), (_screen.Rows, _screen.SeatsPerRow));
    }

    [Fact]
    public async Task Delete_WithSoldSeatsForAFutureShowtime_FailsConflict()
    {
        SeedSoldSeat(Now.AddDays(1), row: 1, number: 1);

        ResultAssert.Fails(await _sut.DeleteAsync(_screen.Id, Ct), 409);
        Assert.True(_screen.IsActive);
    }

    [Fact]
    public async Task Delete_WithAFutureShowtimeWithoutSales_FailsConflict()
    {
        var showtime = SeedShowtime(Now.AddHours(1));

        var error = ResultAssert.Fails(await _sut.DeleteAsync(_screen.Id, Ct), 409);
        Assert.Contains("funciones próximas", error, StringComparison.Ordinal);
        Assert.True(_screen.IsActive);

        showtime.IsActive = false;
        ResultAssert.Succeeds(await _sut.DeleteAsync(_screen.Id, Ct));
        Assert.False(_screen.IsActive);
    }

    [Fact]
    public async Task Delete_WithOnlyPastShowtimes_IsAllowed()
    {
        SeedSoldSeat(Now.AddMinutes(-1), row: 1, number: 1);

        ResultAssert.Succeeds(await _sut.DeleteAsync(_screen.Id, Ct));

        Assert.False(_screen.IsActive);
    }

    private Showtime SeedShowtime(DateTime start)
    {
        var movie = new Movie { Id = Guid.NewGuid(), Title = "Película", DurationMinutes = 90 };
        var showtime = new Showtime { Id = Guid.NewGuid(), MovieId = movie.Id, ScreenId = _screen.Id, StartTime = start, Price = 10m };
        _movies.Seed(movie);
        _showtimes.Seed(showtime);
        return showtime;
    }

    private void SeedSoldSeat(DateTime start, int row, int number)
    {
        var showtime = SeedShowtime(start);
        var purchaseId = Guid.NewGuid();
        _purchases.Seed(new Purchase
        {
            Id = purchaseId,
            ShowtimeId = showtime.Id,
            Tickets = [new Ticket { Id = Guid.NewGuid(), PurchaseId = purchaseId, ShowtimeId = showtime.Id, SeatRow = row, SeatNumber = number }],
        });
    }
}
