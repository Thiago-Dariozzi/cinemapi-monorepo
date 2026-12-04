using Domain.Interfaces;

namespace Domain.Entities;

// Service fee added to every purchase. At most one fee is current at a time.
public class Fee : IEntity
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;

    // 10 = 10 % of the purchase subtotal.
    public decimal Percentage { get; set; }

    // Per purchase, not per ticket.
    public decimal FixedAmount { get; set; }

    // Current: the one applied to new purchases. Not the same as IsActive (soft delete).
    public bool IsCurrent { get; set; }

    public bool IsActive { get; set; } = true;

    public decimal CalculateFor(decimal subtotal) =>
        Math.Round(subtotal * Percentage / 100m + FixedAmount, 2, MidpointRounding.AwayFromZero);
}
