namespace Domain.Models;

public sealed record ShowtimeSeatsStat(
    Guid ShowtimeId,
    DateTime StartTime,
    Guid MovieId,
    string MovieTitle,
    Guid ScreenId,
    string ScreenName,
    int Capacity,
    int SoldSeats);
