using Domain.Interfaces;

namespace Domain.Entities;

// Seats are identified by row (1 = "A") and number within the row. A screen is a full Rows × SeatsPerRow
// rectangle: no missing seats or aisles.
public class Screen : IEntity
{
    public const int MaxRows = 26;
    public const int MaxSeatsPerRow = 40;

    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Rows { get; set; }
    public int SeatsPerRow { get; set; }

    public int Capacity => Rows * SeatsPerRow;

    public bool IsActive { get; set; } = true;

    public bool HasSeat(int row, int number) => row >= 1 && row <= Rows && number >= 1 && number <= SeatsPerRow;
}
