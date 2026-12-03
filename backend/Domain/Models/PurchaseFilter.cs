namespace Domain.Models;

// Dates are the purchase date, in [From, To).
public sealed record PurchaseFilter(Guid? MovieId, Guid? ShowtimeId, DateTime? From, DateTime? To, string? Status);
