namespace Application.DTOs.Reports;

// OccupancyPercentage: sold / capacity × 100, with one decimal.
public sealed record ShowtimeOccupancyResponse(
    Guid ShowtimeId,
    DateTime StartTime,
    Guid MovieId,
    string MovieTitle,
    Guid ScreenId,
    string ScreenName,
    int TotalSeats,
    int SoldSeats,
    decimal OccupancyPercentage);
