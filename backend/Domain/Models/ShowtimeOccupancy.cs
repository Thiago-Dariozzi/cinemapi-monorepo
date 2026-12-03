namespace Domain.Models;

// Enough to check overlaps without loading each showtime's movie (N+1). Keeps the duration even if the
// movie was deleted: the showtime still takes up the screen.
public sealed record ShowtimeOccupancy(Guid ShowtimeId, DateTime StartTime, int DurationMinutes, string MovieTitle);
