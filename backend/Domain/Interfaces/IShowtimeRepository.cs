using Domain.Entities;
using Domain.Models;

namespace Domain.Interfaces;

public interface IShowtimeRepository : IBaseRepository<Showtime>
{
    Task<IReadOnlyList<Showtime>> GetByMovieIdAsync(Guid movieId, CancellationToken ct);

    // movieId null = every movie. Ordered by start time.
    Task<IReadOnlyList<Showtime>> GetUpcomingAsync(Guid? movieId, DateTime after, CancellationToken ct);

    // Movies with an active showtime, in an active screen, starting in [from, to).
    Task<IReadOnlyList<Guid>> GetMovieIdsWithShowtimesAsync(DateTime from, DateTime to, CancellationToken ct);

    Task<bool> HasUpcomingByScreenAsync(Guid screenId, DateTime after, CancellationToken ct);

    // Showtimes starting that calendar day; the time of date is ignored.
    Task<IReadOnlyList<Showtime>> GetByScreenAndDateAsync(Guid screenId, DateTime date, CancellationToken ct);

    // Active showtimes of the screen starting in [from, to), with their movie duration.
    Task<IReadOnlyList<ShowtimeOccupancy>> GetOccupancyByScreenAsync(
        Guid screenId, DateTime from, DateTime to, CancellationToken ct);
}
