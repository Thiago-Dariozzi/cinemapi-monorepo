namespace Application.DTOs.Fees;

// Percentage: 10 = 10 % of the subtotal. FixedAmount: per purchase.
public sealed record FeeResponse(Guid Id, string Name, decimal Percentage, decimal FixedAmount, bool IsCurrent, bool IsActive);
