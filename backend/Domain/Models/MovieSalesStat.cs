namespace Domain.Models;

public sealed record MovieSalesStat(
    Guid MovieId,
    string MovieTitle,
    int Purchases,
    int TicketsSold,
    decimal Subtotal,
    decimal FeeAmount,
    decimal Total);
