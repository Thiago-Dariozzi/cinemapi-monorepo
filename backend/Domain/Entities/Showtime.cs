using Domain.Interfaces;

namespace Domain.Entities;

// The end time isn't stored: it's the movie duration plus CleaningBufferMinutes.
public class Showtime : IEntity
{
    public const int CleaningBufferMinutes = 15;

    public Guid Id { get; set; }
    public Guid MovieId { get; set; }
    public Guid ScreenId { get; set; }
    public DateTime StartTime { get; set; }

    public decimal Price { get; set; }

    public bool IsActive { get; set; } = true;
}
