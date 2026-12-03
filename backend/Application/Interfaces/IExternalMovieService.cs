using Application.DTOs.Movies;
using Application.Services;

namespace Application.Interfaces;

// Search in the external catalog (TMDB) to prefill the movie form.
public interface IExternalMovieService
{
    Task<ServiceResult<IReadOnlyList<ExternalMovieResponse>>> SearchAsync(string? title, CancellationToken ct);
    Task<ServiceResult<ExternalMovieResponse>> GetByIdAsync(int externalId, CancellationToken ct);
}
