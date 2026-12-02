using Application.DTOs.Showtimes;
using Application.Services;

namespace Application.Interfaces;

public interface IShowtimeService
{
    Task<IReadOnlyList<ShowtimeResponse>> GetAllAsync(CancellationToken ct);
    Task<ServiceResult<ShowtimeResponse>> GetByIdAsync(Guid id, CancellationToken ct);
    Task<IReadOnlyList<ShowtimeResponse>> GetByMovieIdAsync(Guid movieId, CancellationToken ct);
    Task<IReadOnlyList<ShowtimeResponse>> GetUpcomingAsync(Guid? movieId, CancellationToken ct);
    Task<IReadOnlyList<ShowtimeResponse>> GetByScreenAndDateAsync(Guid screenId, DateOnly date, CancellationToken ct);
    Task<ServiceResult<SeatMapResponse>> GetSeatMapAsync(Guid id, CancellationToken ct);

    // Upcoming showtimes of a movie grouped by day, with free seats. Empty when the movie isn't showing.
    Task<ServiceResult<IReadOnlyList<ShowtimeDayResponse>>> GetScheduleByMovieAsync(Guid movieId, CancellationToken ct);
    Task<ServiceResult<ShowtimeResponse>> CreateAsync(CreateShowtimeRequest request, CancellationToken ct);
    Task<ServiceResult> UpdateAsync(Guid id, UpdateShowtimeRequest request, CancellationToken ct);
    Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct);
}
