using Domain.Models;

namespace Domain.Interfaces;

// Read-only queries for the staff reports. Everything is aggregated in the database: purchases and tickets
// are never loaded into memory to be summed. Periods are [start, end) in cinema local time.
public interface IReportRepository
{
    // Confirmed purchases made in the period, grouped by movie.
    Task<IReadOnlyList<MovieSalesStat>> GetSalesByMovieAsync(DateTime start, DateTime end, CancellationToken ct);

    // Tickets of purchases made in the period that were cancelled later.
    Task<int> CountCancelledTicketsAsync(DateTime start, DateTime end, CancellationToken ct);

    // Active showtimes starting in the period, with their capacity and tickets sold.
    Task<IReadOnlyList<ShowtimeSeatsStat>> GetShowtimeSeatsAsync(DateTime start, DateTime end, CancellationToken ct);
}
