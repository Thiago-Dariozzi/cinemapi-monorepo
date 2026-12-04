using Domain.Entities;
using Domain.Models;

namespace Domain.Interfaces;

// Sold = active and not cancelled.
public interface ITicketRepository : IBaseRepository<Ticket>
{
    Task<IReadOnlyList<Seat>> GetTakenSeatsAsync(Guid showtimeId, CancellationToken ct);

    Task<bool> HasSoldTicketsAsync(Guid showtimeId, CancellationToken ct);

    // Tickets sold per showtime, for the movie's showtimes starting after 'after', in one query.
    // Showtimes with no sales are left out.
    Task<IReadOnlyDictionary<Guid, int>> CountSoldByShowtimeAsync(Guid movieId, DateTime after, CancellationToken ct);

    // Whether tickets were sold for seats outside Rows × SeatsPerRow in showtimes starting after 'after'
    // (then the screen can't be made smaller).
    Task<bool> HasSoldSeatsOutsideAsync(Guid screenId, int rows, int seatsPerRow, DateTime after, CancellationToken ct);
}
