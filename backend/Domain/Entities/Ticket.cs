using Domain.Interfaces;

namespace Domain.Entities;

// ShowtimeId repeats the purchase's one so the unique seat index (showtime, row, number) needs no join.
public class Ticket : IEntity
{
    public Guid Id { get; set; }
    public Guid PurchaseId { get; set; }
    public Guid ShowtimeId { get; set; }
    public int SeatRow { get; set; }
    public int SeatNumber { get; set; }

    // Showtime.Price when the ticket was bought.
    public decimal Price { get; set; }

    // Cancelled with its purchase: the seat is free again.
    public bool IsCancelled { get; set; }

    public bool IsActive { get; set; } = true;
}
