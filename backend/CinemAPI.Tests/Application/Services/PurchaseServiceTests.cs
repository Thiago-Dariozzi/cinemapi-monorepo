using Application.DTOs.Purchases;
using Application.Services;
using CinemAPI.Tests.Fakes;
using Domain.Entities;

namespace CinemAPI.Tests.Application.Services;

[Trait("Category", "Unit")]
public sealed class PurchaseServiceTests
{
    private static readonly DateTime Now = new(2026, 11, 1, 12, 0, 0);
    private static readonly CancellationToken Ct = CancellationToken.None;

    private readonly FakeMovieRepository _movies = new();
    private readonly FakeScreenRepository _screens = new();
    private readonly FakeUserRepository _users = new();
    private readonly FakeFeeRepository _fees = new();
    private readonly FakeShowtimeRepository _showtimes;
    private readonly FakePurchaseRepository _purchases;
    private readonly FakeTicketRepository _tickets;
    private readonly FakeCurrentUser _currentUser = new();
    private readonly FixedTimeProvider _clock = new(Now);
    private readonly FakeUnitOfWork _unitOfWork = new();
    private readonly PurchaseService _sut;

    private readonly Movie _movie = new() { Id = Guid.NewGuid(), Title = "Película", DurationMinutes = 100, IsShowing = true };

    // 5 rows (A–E) × 8 seats.
    private readonly Screen _screen = new() { Id = Guid.NewGuid(), Name = "Sala 1", Rows = 5, SeatsPerRow = 8 };
    private readonly User _client = new() { Id = Guid.NewGuid(), Name = "Ana", Email = "ana@cine.com", Role = Roles.Client };
    private readonly User _otherClient = new() { Id = Guid.NewGuid(), Name = "Beto", Email = "beto@cine.com", Role = Roles.Client };
    private readonly User _admin = new() { Id = Guid.NewGuid(), Name = "Admin", Email = "admin@cine.com", Role = Roles.Admin };
    private readonly Showtime _showtime;

    public PurchaseServiceTests()
    {
        _showtimes = new FakeShowtimeRepository(_movies);
        _purchases = new FakePurchaseRepository(_showtimes, _movies, _screens, _users);
        _tickets = new FakeTicketRepository(_purchases, _showtimes);
        _movies.Seed(_movie);
        _screens.Seed(_screen);
        _users.Seed(_client, _otherClient, _admin);
        _showtime = SeedShowtime(Now.AddDays(1), price: 10m);
        _currentUser.As(_client);
        _sut = new PurchaseService(_purchases, _showtimes, _movies, _screens, _tickets, _fees, _currentUser, _clock, _unitOfWork);
    }

    [Fact]
    public async Task Create_WithFreeSeatsAndNoFee_SavesThePurchaseWithItsTickets()
    {
        var result = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1), (1, 2), (2, 5)), Ct));

        Assert.Equal(1, _unitOfWork.SaveCount);
        var saved = Assert.Single(_purchases.Stored);
        Assert.Equal(_client.Id, saved.UserId);
        Assert.Equal((30m, 0m, 30m), (result.Subtotal, result.FeeAmount, result.Total));
        Assert.Null(saved.FeeId);
        Assert.Equal(PurchaseStatus.Confirmed, result.Status);
        Assert.Equal(Now, result.CreatedAt);
        Assert.Equal([(1, 1), (1, 2), (2, 5)], result.Tickets.Select(t => (t.Row, t.Number)));
        Assert.All(result.Tickets, t => Assert.Equal(10m, t.Price));
        Assert.True(result.CanCancel);
        Assert.Equal(("Película", "Sala 1", "Ana"), (result.MovieTitle, result.ScreenName, result.UserName));
    }

    [Fact]
    public async Task Create_WithACurrentFee_AddsPercentageAndFixedAmountAndKeepsTheFee()
    {
        var showtime = SeedShowtime(Now.AddDays(2), price: 10.50m);
        var fee = new Fee { Id = Guid.NewGuid(), Name = "Servicio", Percentage = 10m, FixedAmount = 1.50m, IsCurrent = true };
        _fees.Seed(new Fee { Id = Guid.NewGuid(), Name = "Viejo", Percentage = 50m, IsCurrent = false }, fee);

        var result = ResultAssert.Succeeds(await _sut.CreateAsync(Request(showtime, (1, 1), (1, 2), (1, 3)), Ct));

        // 3 × 10.50 = 31.50; 10 % = 3.15 + 1.50 fixed = 4.65.
        Assert.Equal((31.50m, 4.65m, 36.15m), (result.Subtotal, result.FeeAmount, result.Total));
        Assert.Equal(fee.Id, Assert.Single(_purchases.Stored).FeeId);
    }

    [Theory]
    [InlineData(3.33, 15, 0, 0.50)]  // 0.4995 → 0.50 (commercial rounding)
    [InlineData(10.05, 10, 0, 1.01)]  // 1.005 exactly halfway → rounds up (banker's rounding would give 1.00)
    [InlineData(10, 0, 2.5, 2.50)]  // fixed amount only
    [InlineData(10, 12.5, 0, 1.25)]  // percentage only
    public async Task Create_RoundsTheFeeToCents(decimal price, decimal percentage, decimal fixedAmount, decimal expectedFee)
    {
        var showtime = SeedShowtime(Now.AddDays(3), price);
        _fees.Seed(new Fee { Id = Guid.NewGuid(), Name = "Cargo", Percentage = percentage, FixedAmount = fixedAmount, IsCurrent = true });

        var result = ResultAssert.Succeeds(await _sut.CreateAsync(Request(showtime, (1, 1)), Ct));

        Assert.Equal(expectedFee, result.FeeAmount);
        Assert.Equal(price + expectedFee, result.Total);
    }

    [Theory]
    [InlineData(0)]  // starts right now
    [InlineData(-30)]  // started half an hour ago
    public async Task Create_WhenTheShowtimeAlreadyStarted_Fails(int minutesFromNow)
    {
        var showtime = SeedShowtime(Now.AddMinutes(minutesFromNow), price: 10m);

        var error = ResultAssert.Fails(await _sut.CreateAsync(Request(showtime, (1, 1)), Ct), 400);

        Assert.Contains("ya empezó", error, StringComparison.Ordinal);
        Assert.Empty(_purchases.Stored);
    }

    [Fact]
    public async Task Create_WhenTheMovieIsNotShowing_Fails()
    {
        _movie.IsShowing = false;

        var error = ResultAssert.Fails(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct), 400);

        Assert.Contains("no está en cartelera", error, StringComparison.Ordinal);
    }

    [Fact]
    public async Task Create_WhenTheMovieWasDeleted_Fails()
    {
        _movie.IsActive = false;

        ResultAssert.Fails(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct), 400);
    }

    [Fact]
    public async Task Create_WhenTheShowtimeDoesNotExist_FailsInvalidReference()
    {
        var request = new CreatePurchaseRequest(Guid.NewGuid(), [new SeatRequest(1, 1)]);

        ResultAssert.Fails(await _sut.CreateAsync(request, Ct), 400);
    }

    [Fact]
    public async Task Create_WhenASeatIsTaken_FailsConflictNamingTheSeats()
    {
        ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (2, 3), (2, 4)), Ct));
        _currentUser.As(_otherClient);

        var error = ResultAssert.Fails(await _sut.CreateAsync(Request(_showtime, (2, 2), (2, 3), (2, 4)), Ct), 409);

        Assert.Contains("B3, B4", error, StringComparison.Ordinal);
        Assert.Single(_purchases.Stored);
    }

    [Fact]
    public async Task Create_TheSameSeatInAnotherShowtime_IsFree()
    {
        var other = SeedShowtime(Now.AddDays(2), price: 10m);
        ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));

        ResultAssert.Succeeds(await _sut.CreateAsync(Request(other, (1, 1)), Ct));

        Assert.Equal(2, _purchases.Stored.Count);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(11)]
    public async Task Create_WithoutSeatsOrMoreThanTen_Fails(int count)
    {
        var seats = Enumerable.Range(1, count).Select(n => (1 + (n - 1) / 8, 1 + (n - 1) % 8)).ToArray();

        var error = ResultAssert.Fails(await _sut.CreateAsync(Request(_showtime, seats), Ct), 400);

        Assert.Contains("entre 1 y 10", error, StringComparison.Ordinal);
    }

    [Fact]
    public async Task Create_WithTenSeats_IsAllowed()
    {
        var seats = Enumerable.Range(1, 10).Select(n => (1 + (n - 1) / 8, 1 + (n - 1) % 8)).ToArray();

        var result = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, seats), Ct));

        Assert.Equal(10, result.Tickets.Count);
    }

    // [Required] doesn't validate the list items: this used to be a 500.
    [Fact]
    public async Task Create_WithANullSeat_Fails()
    {
        var request = new CreatePurchaseRequest(_showtime.Id, [new SeatRequest(1, 1), null!]);

        ResultAssert.Fails(await _sut.CreateAsync(request, Ct), 400);
        Assert.Empty(_purchases.Stored);
    }

    [Fact]
    public async Task Create_WithARepeatedSeat_Fails()
    {
        var error = ResultAssert.Fails(await _sut.CreateAsync(Request(_showtime, (1, 1), (1, 1)), Ct), 400);

        Assert.Contains("A1", error, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData(6, 1)]  // the screen has rows A–E
    [InlineData(1, 9)]  // and 8 seats per row
    public async Task Create_WithASeatOutsideTheScreen_Fails(int row, int number)
    {
        var error = ResultAssert.Fails(await _sut.CreateAsync(Request(_showtime, (1, 1), (row, number)), Ct), 400);

        Assert.Contains("no tiene la butaca", error, StringComparison.Ordinal);
        Assert.Empty(_purchases.Stored);
    }

    // Two concurrent purchases pass the check together: the database unique index rejects the second one.
    [Fact]
    public async Task Create_WhenTheDatabaseRejectsTheSeat_FailsSeatConflict()
    {
        _unitOfWork.RejectByUniqueIndex = true;

        var error = ResultAssert.Fails(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct), 409);

        Assert.Contains("se acaba de vender", error, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData(121, true)]  // more than 2 h left
    [InlineData(120, false)]  // exactly 2 h: too late
    [InlineData(30, false)]
    public async Task Cancel_ByTheOwner_OnlyMoreThanTwoHoursBefore(int minutesBeforeStart, bool allowed)
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (3, 3)), Ct));
        _clock.Now = _showtime.StartTime.AddMinutes(-minutesBeforeStart);

        if (allowed)
        {
            var result = ResultAssert.Succeeds(await _sut.CancelMineAsync(purchase.Id, Ct));
            Assert.Equal(PurchaseStatus.Cancelled, result.Status);
            Assert.Equal(_clock.Now, result.CancelledAt);
            Assert.False(result.CanCancel);
        }
        else
        {
            var error = ResultAssert.Fails(await _sut.CancelMineAsync(purchase.Id, Ct), 400);
            Assert.Contains("2 horas", error, StringComparison.Ordinal);
            Assert.Equal(PurchaseStatus.Confirmed, _purchases.Stored.Single().Status);
        }
    }

    [Fact]
    public async Task CancelMine_AnActivePurchase_FreesTheSeats()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (3, 3), (3, 4)), Ct));

        ResultAssert.Succeeds(await _sut.CancelMineAsync(purchase.Id, Ct));

        Assert.All(_purchases.Stored.Single().Tickets, t => Assert.True(t.IsCancelled));
        Assert.Empty(await _tickets.GetTakenSeatsAsync(_showtime.Id, Ct));
        _currentUser.As(_otherClient);
        ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (3, 3)), Ct));
    }

    [Fact]
    public async Task Cancel_APurchaseOfAnotherClient_FailsForbidden()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));
        _currentUser.As(_otherClient);

        ResultAssert.Fails(await _sut.CancelMineAsync(purchase.Id, Ct), 403);
        Assert.Equal(PurchaseStatus.Confirmed, _purchases.Stored.Single().Status);
    }

    [Fact]
    public async Task Cancel_ByStaff_WorksEvenAfterTheShowtimeStarted()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));
        _clock.Now = _showtime.StartTime.AddMinutes(10);
        _currentUser.As(_admin);

        var result = ResultAssert.Succeeds(await _sut.CancelAnyAsync(purchase.Id, Ct));

        Assert.Equal(PurchaseStatus.Cancelled, result.Status);
    }

    [Fact]
    public async Task CancelMine_OnAnotherClientsCancelledPurchase_FailsForbiddenNotConflict()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));
        ResultAssert.Succeeds(await _sut.CancelMineAsync(purchase.Id, Ct));
        _currentUser.As(_otherClient);

        ResultAssert.Fails(await _sut.CancelMineAsync(purchase.Id, Ct), 403);
    }

    [Fact]
    public async Task CancelAny_ByAClientEvenForTheirOwnPurchase_FailsForbidden()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));

        ResultAssert.Fails(await _sut.CancelAnyAsync(purchase.Id, Ct), 403);
        Assert.Equal(PurchaseStatus.Confirmed, _purchases.Stored.Single().Status);
    }

    [Fact]
    public async Task CancelMine_ByStaffForAPurchaseOfAClient_FailsForbidden()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));
        _currentUser.As(_admin);

        ResultAssert.Fails(await _sut.CancelMineAsync(purchase.Id, Ct), 403);
    }

    [Fact]
    public async Task Cancel_Twice_FailsConflict()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));
        ResultAssert.Succeeds(await _sut.CancelMineAsync(purchase.Id, Ct));

        ResultAssert.Fails(await _sut.CancelMineAsync(purchase.Id, Ct), 409);
    }

    [Fact]
    public async Task Cancel_WhenThePurchaseDoesNotExist_FailsNotFound()
    {
        ResultAssert.Fails(await _sut.CancelMineAsync(Guid.NewGuid(), Ct), 404);
    }

    [Fact]
    public async Task GetById_OfAnotherClient_FailsForbiddenButStaffCanSeeIt()
    {
        var purchase = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));

        _currentUser.As(_otherClient);
        ResultAssert.Fails(await _sut.GetByIdAsync(purchase.Id, Ct), 403);

        _currentUser.As(_admin);
        Assert.Equal(purchase.Id, (ResultAssert.Succeeds(await _sut.GetByIdAsync(purchase.Id, Ct))).Id);
    }

    [Fact]
    public async Task GetMine_WithPurchasesOfSeveralClients_ReturnsOnlyThoseOfTheTokenUser()
    {
        var mine = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));
        _currentUser.As(_otherClient);
        ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 2)), Ct));
        _currentUser.As(_client);

        var result = await _sut.GetMineAsync(Ct);

        Assert.Equal([mine.Id], result.Select(p => p.Id));
    }

    // Used to answer 500: the filter asks for the next day and 31/12/9999 has none.
    [Fact]
    public async Task Search_UpToTheLastRepresentableDay_ReturnsBadRequest()
    {
        _currentUser.As(_admin);

        ResultAssert.Fails(await _sut.SearchAsync(new(null, null, null, DateOnly.MaxValue, null), Ct), 400);
    }

    [Fact]
    public async Task Search_ByMovieShowtimeDayAndStatus_ReturnsOnlyTheMatchingPurchases()
    {
        var otherMovie = new Movie { Id = Guid.NewGuid(), Title = "Otra", DurationMinutes = 90, IsShowing = true };
        _movies.Seed(otherMovie);
        var otherShowtime = SeedShowtime(Now.AddDays(1).AddHours(4), price: 8m, otherMovie);
        var first = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 1)), Ct));
        _clock.Now = Now.AddDays(-3);
        var older = ResultAssert.Succeeds(await _sut.CreateAsync(Request(_showtime, (1, 2)), Ct));
        var cancelled = ResultAssert.Succeeds(await _sut.CreateAsync(Request(otherShowtime, (1, 1)), Ct));
        ResultAssert.Succeeds(await _sut.CancelMineAsync(cancelled.Id, Ct));
        _currentUser.As(_admin);

        Assert.Equal([first.Id, older.Id], Ids(ResultAssert.Succeeds(await _sut.SearchAsync(new(_movie.Id, null, null, null, null), Ct))));
        Assert.Equal([cancelled.Id], Ids(ResultAssert.Succeeds(await _sut.SearchAsync(new(null, otherShowtime.Id, null, null, null), Ct))));
        Assert.Equal([first.Id], Ids(ResultAssert.Succeeds(await _sut.SearchAsync(new(null, null, DateOnly.FromDateTime(Now), DateOnly.FromDateTime(Now), null), Ct))));
        Assert.Equal([cancelled.Id], Ids(ResultAssert.Succeeds(await _sut.SearchAsync(new(null, null, null, null, PurchaseStatus.Cancelled), Ct))));
    }

    [Theory]
    [InlineData("Pagada")]
    [InlineData("confirmed")]
    public async Task Search_WithAnUnknownStatus_Fails(string status)
    {
        ResultAssert.Fails(await _sut.SearchAsync(new(null, null, null, null, status), Ct), 400);
    }

    [Fact]
    public async Task Search_WithFromAfterTo_Fails()
    {
        var day = DateOnly.FromDateTime(Now);

        ResultAssert.Fails(await _sut.SearchAsync(new(null, null, day, day.AddDays(-1), null), Ct), 400);
    }

    private static List<Guid> Ids(IEnumerable<PurchaseResponse> purchases) => purchases.Select(p => p.Id).ToList();

    private static CreatePurchaseRequest Request(Showtime showtime, params (int Row, int Number)[] seats) =>
        new(showtime.Id, seats.Select(s => new SeatRequest(s.Row, s.Number)).ToList());

    private Showtime SeedShowtime(DateTime start, decimal price, Movie? movie = null)
    {
        var showtime = new Showtime { Id = Guid.NewGuid(), MovieId = (movie ?? _movie).Id, ScreenId = _screen.Id, StartTime = start, Price = price };
        _showtimes.Seed(showtime);
        return showtime;
    }
}
