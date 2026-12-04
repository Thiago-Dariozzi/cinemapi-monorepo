namespace Application.DTOs.Purchases;

// From and To are purchase days, both included. Status: Confirmed or Cancelled.
public sealed record PurchaseSearchRequest(Guid? MovieId, Guid? ShowtimeId, DateOnly? From, DateOnly? To, string? Status);
