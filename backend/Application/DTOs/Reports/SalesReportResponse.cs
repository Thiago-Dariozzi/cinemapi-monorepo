namespace Application.DTOs.Reports;

// Confirmed purchases only; TicketsCancelled counts the tickets of the period's purchases that were cancelled.
public sealed record SalesReportResponse(
    DateOnly From,
    DateOnly To,
    int Purchases,
    int TicketsSold,
    int TicketsCancelled,
    decimal TicketRevenue,
    decimal FeesCollected,
    decimal TotalRevenue,
    IReadOnlyList<MovieSalesResponse> ByMovie);
