using Application.DTOs.Movies;
using Application.Services;
using CinemAPI.Tests.Fakes;
using Domain.Entities;

namespace CinemAPI.Tests.Application.Services;

[Trait("Category", "Unit")]
public sealed class MovieServiceTests
{
    private static readonly CancellationToken Ct = CancellationToken.None;

    private readonly FakeMovieRepository _movies = new();
    private readonly FakeGenreRepository _genres = new();
    private readonly FakeShowtimeRepository _showtimes;
    private readonly FixedTimeProvider _clock = new(new DateTime(2026, 11, 2, 15, 0, 0));
    private readonly FakeUnitOfWork _unitOfWork = new();
    private readonly MovieService _sut;

    private readonly Genre _drama = new() { Id = Guid.NewGuid(), Name = "Drama" };

    public MovieServiceTests()
    {
        _genres.Seed(_drama);
        _showtimes = new FakeShowtimeRepository(_movies);
        _sut = new MovieService(_movies, _genres, _showtimes, _clock, _unitOfWork);
    }

    // A GenreId that doesn't exist used to end in an FK violation (500).
    [Fact]
    public async Task Create_WhenGenreDoesNotExist_ReturnsBadRequest()
    {
        ResultAssert.Fails(await _sut.CreateAsync(NewRequest(Guid.NewGuid()), Ct), 400);
        Assert.Empty(_movies.Stored);
    }

    [Fact]
    public async Task Create_WhenGenreIsInactive_ReturnsBadRequest()
    {
        _drama.IsActive = false;

        ResultAssert.Fails(await _sut.CreateAsync(NewRequest(_drama.Id), Ct), 400);
    }

    [Fact]
    public async Task Create_DefaultsToShowing_AndKeepsIsActiveForSoftDeleteOnly()
    {
        var created = ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id), Ct));

        Assert.True(created.IsShowing);
        Assert.True(created.IsActive);
    }

    // Not showing is IsShowing = false; the movie still exists (it isn't deleted).
    [Fact]
    public async Task Update_SettingNotShowing_KeepsTheMovieActiveAndListed()
    {
        var created = ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id), Ct));

        ResultAssert.Succeeds(await _sut.UpdateAsync(created.Id, ToUpdate(NewRequest(_drama.Id)) with { IsShowing = false }, Ct));

        var listed = Assert.Single(await _sut.GetAllAsync(Ct));
        Assert.False(listed.IsShowing);
        Assert.True(listed.IsActive);
    }

    [Fact]
    public async Task GetShowingMovies_WithoutFilters_ExcludesMoviesNotShowing()
    {
        var showing = ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id), Ct));
        ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id) with { IsShowing = false }, Ct));

        var listed = ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(genreId: null, date: null, Ct));

        Assert.Equal(showing.Id, Assert.Single(listed).Id);
    }

    [Fact]
    public async Task GetShowingMovies_ByGenre_OnlyReturnsThatGenre()
    {
        var comedy = new Genre { Id = Guid.NewGuid(), Name = "Comedia" };
        _genres.Seed(comedy);
        var drama = ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id), Ct));
        ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(comedy.Id), Ct));

        var listed = ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(_drama.Id, date: null, Ct));

        Assert.Equal(drama.Id, Assert.Single(listed).Id);
    }

    // The clock says 2/11 at 15:00.
    [Fact]
    public async Task GetShowingMovies_ByDate_OnlyMoviesWithAShowtimeThatDayThatHasNotStarted()
    {
        var tonight = await CreateWithShowtimeAsync(new DateTime(2026, 11, 2, 21, 0, 0));
        await CreateWithShowtimeAsync(new DateTime(2026, 11, 2, 11, 0, 0));  // already started
        await CreateWithShowtimeAsync(new DateTime(2026, 11, 3, 0, 0, 0));  // next day
        var deletedShowtime = await CreateWithShowtimeAsync(new DateTime(2026, 11, 2, 22, 0, 0));
        _showtimes.Stored.Single(s => s.MovieId == deletedShowtime).IsActive = false;
        ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id), Ct));  // no showtimes

        var listed = ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(genreId: null, new DateOnly(2026, 11, 2), Ct));

        Assert.Equal(tonight, Assert.Single(listed).Id);
    }

    // Same as purchases and the schedule: a showtime starting right now is no longer on sale.
    [Fact]
    public async Task GetShowingMovies_ByDate_AShowtimeStartingRightNowDoesNotCount()
    {
        await CreateWithShowtimeAsync(new DateTime(2026, 11, 2, 15, 0, 0));

        Assert.Empty(ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(genreId: null, new DateOnly(2026, 11, 2), Ct)));
    }

    [Fact]
    public async Task GetShowingMovies_ByAFutureDate_IncludesMidnightAndExcludesTheNextMidnight()
    {
        var atMidnight = await CreateWithShowtimeAsync(new DateTime(2026, 11, 5, 0, 0, 0));
        var lastMinute = await CreateWithShowtimeAsync(new DateTime(2026, 11, 5, 23, 59, 0));
        await CreateWithShowtimeAsync(new DateTime(2026, 11, 6, 0, 0, 0));

        var listed = ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(genreId: null, new DateOnly(2026, 11, 5), Ct));

        Assert.Equal(new[] { atMidnight, lastMinute }.Order(), listed.Select(m => m.Id).Order());
    }

    [Fact]
    public async Task GetShowingMovies_ByDate_CombinesWithTheGenreAndAPastDayHasNone()
    {
        var movie = await CreateWithShowtimeAsync(new DateTime(2026, 11, 4, 20, 0, 0));

        Assert.Single(ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(_drama.Id, new DateOnly(2026, 11, 4), Ct)));
        Assert.Empty(ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(Guid.NewGuid(), new DateOnly(2026, 11, 4), Ct)));
        Assert.Empty(ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(genreId: null, new DateOnly(2026, 11, 1), Ct)));
        Assert.Equal(movie, Assert.Single(ResultAssert.Succeeds(await _sut.GetShowingMoviesAsync(genreId: null, date: null, Ct))).Id);
    }

    // Used to answer 500: the filter asks for the next day and 31/12/9999 has none.
    [Fact]
    public async Task GetShowingMovies_OnTheLastRepresentableDay_ReturnsBadRequest()
    {
        ResultAssert.Fails(await _sut.GetShowingMoviesAsync(genreId: null, DateOnly.MaxValue, Ct), 400);
    }

    [Fact]
    public async Task Update_WhenItsGenreWasDeleted_CanStillBeEditedWithoutChangingIt()
    {
        var created = ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id), Ct));
        _drama.IsActive = false;

        ResultAssert.Succeeds(await _sut.UpdateAsync(created.Id, ToUpdate(NewRequest(_drama.Id)) with { Title = "Nuevo título" }, Ct));

        Assert.Equal("Nuevo título", Assert.Single(_movies.Stored).Title);
    }

    private async Task<Guid> CreateWithShowtimeAsync(DateTime start)
    {
        var movie = ResultAssert.Succeeds(await _sut.CreateAsync(NewRequest(_drama.Id), Ct));
        _showtimes.Seed(new Showtime { Id = Guid.NewGuid(), MovieId = movie.Id, ScreenId = Guid.NewGuid(), StartTime = start, Price = 10m });
        return movie.Id;
    }

    private static CreateMovieRequest NewRequest(Guid genreId) =>
        new("Película", "Sinopsis", 120, genreId, "", new DateTime(2026, 1, 1), 10m);

    private static UpdateMovieRequest ToUpdate(CreateMovieRequest r) =>
        new(r.Title, r.Synopsis, r.DurationMinutes, r.GenreId, r.ImageUrl, r.ReleaseDate, r.SuggestedPrice, r.IsShowing);
}
