namespace Application.DTOs.Showtimes;

// A movie's showtimes on one day (cinema local time), ordered by start time.
public sealed record ShowtimeDayResponse(DateOnly Date, IReadOnlyList<ShowtimeAvailabilityResponse> Showtimes);
