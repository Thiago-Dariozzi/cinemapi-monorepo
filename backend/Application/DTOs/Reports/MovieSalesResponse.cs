namespace Application.DTOs.Reports;

// TicketRevenue: paid for the tickets; FeesCollected: the service fee; TotalRevenue: both.
public sealed record MovieSalesResponse(
    Guid MovieId,
    string MovieTitle,
    int Purchases,
    int TicketsSold,
    decimal TicketRevenue,
    decimal FeesCollected,
    decimal TotalRevenue);
