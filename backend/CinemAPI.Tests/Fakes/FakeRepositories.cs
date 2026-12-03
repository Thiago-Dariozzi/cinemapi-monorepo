using Domain.Entities;
using Domain.Interfaces;
using Domain.Models;

namespace CinemAPI.Tests.Fakes;

public sealed class FakeGenreRepository : InMemoryRepository<Genre>, IGenreRepository;

public sealed class FakeScreenRepository : InMemoryRepository<Screen>, IScreenRepository;

public sealed class FakeUserRepository : InMemoryRepository<User>, IUserRepository
{
    // Like the database collation: case-insensitive.
    public Task<User?> GetByEmailAsync(string email, CancellationToken ct) =>
        Task.FromResult(Active().FirstOrDefault(u => SameEmail(u.Email, email)));

    // Like the real repository: deactivated users count too.
    public Task<bool> EmailExistsAsync(string email, Guid? excludeId, CancellationToken ct) =>
        Task.FromResult(Stored.Any(u => SameEmail(u.Email, email) && u.Id != excludeId));

    // Like the real repository: includes deactivated users and searches case-insensitively.
    public Task<IReadOnlyList<User>> GetByRolesAsync(IReadOnlyCollection<string> roles, string? search, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<User>>(Stored
            .Where(u => roles.Contains(u.Role))
            .Where(u => search is null
                || u.Name.Contains(search, StringComparison.OrdinalIgnoreCase)
                || u.Email.Contains(search, StringComparison.OrdinalIgnoreCase))
            .OrderBy(u => u.Name)
            .ToList());

    public Task<User?> GetByIdIncludingInactiveAsync(Guid id, CancellationToken ct) =>
        Task.FromResult(Stored.FirstOrDefault(u => u.Id == id));

    public Task<int> CountByRoleAsync(string role, CancellationToken ct) =>
        Task.FromResult(Active().Count(u => u.Role == role));

    private static bool SameEmail(string a, string b) => string.Equals(a, b, StringComparison.OrdinalIgnoreCase);
}

public sealed class FakeMovieRepository : InMemoryRepository<Movie>, IMovieRepository
{
    public Task<IReadOnlyList<Movie>> GetByTitleAsync(string title, CancellationToken ct) =>
        List(Active().Where(m => string.Equals(m.Title, title, StringComparison.OrdinalIgnoreCase)));

    public Task<IReadOnlyList<Movie>> GetShowingMoviesAsync(Guid? genreId, CancellationToken ct) =>
        List(Active().Where(m => m.IsShowing && (genreId is null || m.GenreId == genreId)).OrderByDescending(m => m.ReleaseDate));

    public Task<IReadOnlyList<Movie>> GetByGenreAsync(Guid genreId, CancellationToken ct) =>
        List(Active().Where(m => m.GenreId == genreId));

    public Task<int> CountByGenreAsync(Guid genreId, CancellationToken ct) =>
        Task.FromResult(Active().Count(m => m.GenreId == genreId));

    public Task<int?> GetDurationIncludingDeletedAsync(Guid movieId, CancellationToken ct) =>
        Task.FromResult(Stored.Where(m => m.Id == movieId).Select(m => (int?)m.DurationMinutes).FirstOrDefault());

    private static Task<IReadOnlyList<Movie>> List(IEnumerable<Movie> movies) =>
        Task.FromResult<IReadOnlyList<Movie>>(movies.ToList());
}

// Needs the movies to build the occupancy, like the real repository's join.
public sealed class FakeShowtimeRepository(FakeMovieRepository movies) : InMemoryRepository<Showtime>, IShowtimeRepository
{
    public Task<IReadOnlyList<Showtime>> GetByMovieIdAsync(Guid movieId, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<Showtime>>(Active().Where(s => s.MovieId == movieId).OrderBy(s => s.StartTime).ToList());

    public Task<IReadOnlyList<Showtime>> GetUpcomingAsync(Guid? movieId, DateTime after, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<Showtime>>(Active()
            .Where(s => s.StartTime > after && (movieId is null || s.MovieId == movieId))
            .OrderBy(s => s.StartTime)
            .ToList());

    // Doesn't check whether the screen is active (this fake doesn't know screens); the integration test covers it.
    public Task<IReadOnlyList<Guid>> GetMovieIdsWithShowtimesAsync(DateTime from, DateTime to, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<Guid>>(Active()
            .Where(s => s.StartTime >= from && s.StartTime < to)
            .Select(s => s.MovieId)
            .Distinct()
            .ToList());

    public Task<bool> HasUpcomingByScreenAsync(Guid screenId, DateTime after, CancellationToken ct) =>
        Task.FromResult(Active().Any(s => s.ScreenId == screenId && s.StartTime > after));

    public Task<IReadOnlyList<Showtime>> GetByScreenAndDateAsync(Guid screenId, DateTime date, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<Showtime>>(Active()
            .Where(s => s.ScreenId == screenId && s.StartTime >= date.Date && s.StartTime < date.Date.AddDays(1))
            .OrderBy(s => s.StartTime)
            .ToList());

    // Like the real repository: the duration is there even if the movie was deleted.
    public Task<IReadOnlyList<ShowtimeOccupancy>> GetOccupancyByScreenAsync(
        Guid screenId, DateTime from, DateTime to, CancellationToken ct)
    {
        var allMovies = movies.Stored.ToDictionary(m => m.Id);
        return Task.FromResult<IReadOnlyList<ShowtimeOccupancy>>(Active()
            .Where(s => s.ScreenId == screenId && s.StartTime >= from && s.StartTime < to)
            .OrderBy(s => s.StartTime)
            .Select(s => new ShowtimeOccupancy(s.Id, s.StartTime, allMovies[s.MovieId].DurationMinutes, allMovies[s.MovieId].Title))
            .ToList());
    }
}

// Tickets live inside the purchases, as in the database: they are read from FakePurchaseRepository.
public sealed class FakeTicketRepository(FakePurchaseRepository purchases, FakeShowtimeRepository showtimes) : ITicketRepository
{
    public Task<IReadOnlyList<Ticket>> GetAllAsync(CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<Ticket>>(Active().ToList());

    public Task<Ticket?> GetByIdAsync(Guid id, CancellationToken ct) =>
        Task.FromResult(Active().FirstOrDefault(t => t.Id == id));

    public Task<bool> ExistsAsync(Guid id, CancellationToken ct) => Task.FromResult(Active().Any(t => t.Id == id));

    public void Add(Ticket entity) => throw new NotSupportedException("Las entradas se agregan dentro de una compra.");

    public Task<IReadOnlyList<Seat>> GetTakenSeatsAsync(Guid showtimeId, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<Seat>>(Sold()
            .Where(t => t.ShowtimeId == showtimeId)
            .OrderBy(t => t.SeatRow).ThenBy(t => t.SeatNumber)
            .Select(t => new Seat(t.SeatRow, t.SeatNumber))
            .ToList());

    public Task<bool> HasSoldTicketsAsync(Guid showtimeId, CancellationToken ct) =>
        Task.FromResult(Sold().Any(t => t.ShowtimeId == showtimeId));

    public Task<IReadOnlyDictionary<Guid, int>> CountSoldByShowtimeAsync(Guid movieId, DateTime after, CancellationToken ct)
    {
        var upcoming = showtimes.Stored.Where(s => s.IsActive && s.MovieId == movieId && s.StartTime > after).Select(s => s.Id).ToHashSet();
        return Task.FromResult<IReadOnlyDictionary<Guid, int>>(Sold()
            .Where(t => upcoming.Contains(t.ShowtimeId))
            .GroupBy(t => t.ShowtimeId)
            .ToDictionary(g => g.Key, g => g.Count()));
    }

    public Task<bool> HasSoldSeatsOutsideAsync(Guid screenId, int rows, int seatsPerRow, DateTime after, CancellationToken ct)
    {
        var showtimeById = showtimes.Stored.Where(s => s.IsActive).ToDictionary(s => s.Id);
        return Task.FromResult(Sold().Any(t =>
            showtimeById.TryGetValue(t.ShowtimeId, out var s) && s.ScreenId == screenId && s.StartTime > after
            && (t.SeatRow > rows || t.SeatNumber > seatsPerRow)));
    }

    // Like the Tickets global filter: only looks at the ticket (not the purchase), same as TicketRepository.
    private IEnumerable<Ticket> Active() =>
        purchases.Stored.SelectMany(p => p.Tickets).Where(t => t.IsActive);

    private IEnumerable<Ticket> Sold() => Active().Where(t => !t.IsCancelled);
}

public sealed class FakeFeeRepository : InMemoryRepository<Fee>, IFeeRepository
{
    public Task<Fee?> GetCurrentAsync(CancellationToken ct) => Task.FromResult(Active().FirstOrDefault(f => f.IsCurrent));

    public Task<Fee?> GetCurrentForUpdateAsync(CancellationToken ct) => GetCurrentAsync(ct);
}

// Builds the details from the other fakes, deleted rows included (like the real join).
public sealed class FakePurchaseRepository(
    FakeShowtimeRepository showtimes,
    FakeMovieRepository movies,
    FakeScreenRepository screens,
    FakeUserRepository users) : InMemoryRepository<Purchase>, IPurchaseRepository
{
    public Task<PurchaseDetails?> GetDetailsAsync(Guid id, CancellationToken ct) =>
        Task.FromResult(Details().FirstOrDefault(p => p.Id == id));

    public Task<IReadOnlyList<PurchaseDetails>> GetByUserAsync(Guid userId, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<PurchaseDetails>>(Details().Where(p => p.UserId == userId).OrderByDescending(p => p.StartTime).ToList());

    public Task<IReadOnlyList<PurchaseDetails>> SearchAsync(PurchaseFilter filter, CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<PurchaseDetails>>(Details()
            .Where(p => filter.MovieId is null || p.MovieId == filter.MovieId)
            .Where(p => filter.ShowtimeId is null || p.ShowtimeId == filter.ShowtimeId)
            .Where(p => filter.From is null || p.CreatedAt >= filter.From)
            .Where(p => filter.To is null || p.CreatedAt < filter.To)
            .Where(p => string.IsNullOrEmpty(filter.Status) || p.Status == filter.Status)
            .OrderByDescending(p => p.CreatedAt)
            .ToList());

    private IEnumerable<PurchaseDetails> Details() => Active().Select(p =>
    {
        var showtime = showtimes.Stored.Single(s => s.Id == p.ShowtimeId);
        var movie = movies.Stored.Single(m => m.Id == showtime.MovieId);
        var screen = screens.Stored.Single(s => s.Id == showtime.ScreenId);
        var user = users.Stored.FirstOrDefault(u => u.Id == p.UserId);
        return new PurchaseDetails(
            p.Id, p.UserId, user?.Name ?? string.Empty, user?.Email ?? string.Empty,
            showtime.Id, showtime.StartTime, movie.Id, movie.Title, screen.Id, screen.Name,
            p.CreatedAt, p.Subtotal, p.FeeAmount, p.Total, p.Status, p.CancelledAt,
            p.Tickets.Where(t => t.IsActive).OrderBy(t => t.SeatRow).ThenBy(t => t.SeatNumber)
                .Select(t => new PurchasedSeat(t.Id, t.SeatRow, t.SeatNumber, t.Price)).ToList());
    });
}

// Returns what the test loads and keeps the requested period (the real aggregation is tested by the
// integration test against LocalDB).
public sealed class FakeReportRepository : IReportRepository
{
    public List<MovieSalesStat> Sales { get; } = [];
    public List<ShowtimeSeatsStat> Seats { get; } = [];
    public int CancelledTickets { get; set; }
    public (DateTime From, DateTime To)? LastPeriod { get; private set; }

    public Task<IReadOnlyList<MovieSalesStat>> GetSalesByMovieAsync(DateTime start, DateTime end, CancellationToken ct)
    {
        LastPeriod = (start, end);
        return Task.FromResult<IReadOnlyList<MovieSalesStat>>(Sales);
    }

    public Task<int> CountCancelledTicketsAsync(DateTime start, DateTime end, CancellationToken ct) => Task.FromResult(CancelledTickets);

    public Task<IReadOnlyList<ShowtimeSeatsStat>> GetShowtimeSeatsAsync(DateTime start, DateTime end, CancellationToken ct)
    {
        LastPeriod = (start, end);
        return Task.FromResult<IReadOnlyList<ShowtimeSeatsStat>>(Seats);
    }
}
