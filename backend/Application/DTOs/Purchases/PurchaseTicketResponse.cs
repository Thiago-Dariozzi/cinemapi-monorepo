namespace Application.DTOs.Purchases;

// Row 1 = "A".
public sealed record PurchaseTicketResponse(Guid Id, int Row, int Number, decimal Price);
