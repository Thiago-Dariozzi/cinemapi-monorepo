using Domain.Models;

namespace Domain.Interfaces;

// External movie catalog (TMDB). When the provider fails or doesn't answer, it throws HttpRequestException,
// with StatusCode set if the provider answered with an error.
public interface IExternalMovieHandler
{
    Task<IReadOnlyList<ExternalMovie>> SearchAsync(string title, CancellationToken ct);
    Task<ExternalMovie> GetByIdAsync(int externalId, CancellationToken ct);
}
