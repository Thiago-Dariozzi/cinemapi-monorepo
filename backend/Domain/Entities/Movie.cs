using Domain.Interfaces;

namespace Domain.Entities;

public class Movie : IEntity
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Synopsis { get; set; } = string.Empty;
    public int DurationMinutes { get; set; }
    public Guid GenreId { get; set; }
    public string ImageUrl { get; set; } = string.Empty;
    public DateTime ReleaseDate { get; set; }

    // Only prefills the price of a new showtime; the selling price is Showtime.Price, set per showtime.
    public decimal? SuggestedPrice { get; set; }

    // Business status, editable. Not the same as IsActive (soft delete).
    public bool IsShowing { get; set; } = true;

    public bool IsActive { get; set; } = true;
}
