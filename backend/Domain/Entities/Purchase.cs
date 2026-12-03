using Domain.Interfaces;

namespace Domain.Entities;

// Several seats of one showtime. Amounts are stored when buying: later changes to the showtime price
// or the current fee don't recalculate past purchases.
public class Purchase : IEntity
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public Guid ShowtimeId { get; set; }

    // Cinema local time, like Showtime.StartTime.
    public DateTime CreatedAt { get; set; }

    public decimal Subtotal { get; set; }
    public Guid? FeeId { get; set; }
    public decimal FeeAmount { get; set; }
    public decimal Total { get; set; }
    public string Status { get; set; } = PurchaseStatus.Confirmed;
    public DateTime? CancelledAt { get; set; }
    public bool IsActive { get; set; } = true;

    public List<Ticket> Tickets { get; set; } = [];

    public bool IsCancelled => Status == PurchaseStatus.Cancelled;
}
