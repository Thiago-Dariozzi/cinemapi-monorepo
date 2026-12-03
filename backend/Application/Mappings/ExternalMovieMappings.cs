using Application.DTOs.Movies;
using Domain.Models;

namespace Application.Mappings;

public static class ExternalMovieMappings
{
    public static ExternalMovieResponse ToResponse(this ExternalMovie movie) =>
        new(movie.ExternalId, movie.Title, movie.Synopsis, movie.DurationMinutes, movie.ReleaseDate, movie.PosterUrl);
}
