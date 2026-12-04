namespace Application.DTOs.Showtimes;

public sealed record ShowtimeAvailabilityResponse(
    Guid Id,
    DateTime StartTime,
    Guid ScreenId,
    string ScreenName,
    decimal Price,
    int TotalSeats,
    int AvailableSeats);
