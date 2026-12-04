namespace Domain.Models;

// A movie from the external catalog (TMDB), used to prefill the movie form. The search doesn't bring the
// duration: only the detail of one movie does.
public sealed record ExternalMovie(
    int ExternalId,
    string Title,
    string? Synopsis,
    int? DurationMinutes,
    DateOnly? ReleaseDate,
    string? PosterUrl);
