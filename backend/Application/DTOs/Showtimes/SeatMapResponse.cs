namespace Application.DTOs.Showtimes;

// The screen is Rows × SeatsPerRow and TakenSeats are the sold ones. IsOnSale: whether tickets can be bought
// now (the showtime hasn't started and the movie is showing).
public sealed record SeatMapResponse(
    Guid ShowtimeId,
    Guid MovieId,
    string MovieTitle,
    Guid ScreenId,
    string ScreenName,
    DateTime StartTime,
    decimal Price,
    int Rows,
    int SeatsPerRow,
    bool IsOnSale,
    IReadOnlyList<SeatResponse> TakenSeats);
