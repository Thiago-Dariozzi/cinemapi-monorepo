namespace Application.DTOs.Reports;

// The day's occupancy counts all the day's seats together (not the average of the percentages).
public sealed record OccupancyReportResponse(
    DateOnly Date,
    int TotalSeats,
    int SoldSeats,
    decimal OccupancyPercentage,
    IReadOnlyList<ShowtimeOccupancyResponse> Showtimes);
