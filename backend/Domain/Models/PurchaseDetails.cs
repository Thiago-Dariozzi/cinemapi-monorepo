namespace Domain.Models;

// A purchase with what's needed to show it (movie, screen, start time, client and seats) in one query.
// Includes deleted movies, screens and users: the purchase still happened.
public sealed record PurchaseDetails(
    Guid Id,
    Guid UserId,
    string UserName,
    string UserEmail,
    Guid ShowtimeId,
    DateTime StartTime,
    Guid MovieId,
    string MovieTitle,
    Guid ScreenId,
    string ScreenName,
    DateTime CreatedAt,
    decimal Subtotal,
    decimal FeeAmount,
    decimal Total,
    string Status,
    DateTime? CancelledAt,
    IReadOnlyList<PurchasedSeat> Seats);

public sealed record PurchasedSeat(Guid TicketId, int Row, int Number, decimal Price);
