namespace Application.DTOs.Movies;

public sealed record ExternalMovieResponse(
    int ExternalId,
    string Title,
    string? Synopsis,
    int? DurationMinutes,
    DateOnly? ReleaseDate,
    string? ImageUrl);
