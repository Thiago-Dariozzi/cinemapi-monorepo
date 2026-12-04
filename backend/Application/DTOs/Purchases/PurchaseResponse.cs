namespace Application.DTOs.Purchases;

// Total = Subtotal + FeeAmount, stored when buying. CanCancel: whether the current user can cancel it now
// (a client, up to 2 hours before the showtime; staff, always).
public sealed record PurchaseResponse(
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
    bool CanCancel,
    IReadOnlyList<PurchaseTicketResponse> Tickets);
