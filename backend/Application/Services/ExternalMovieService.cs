using System.Net;
using Application.DTOs.Movies;
using Application.Interfaces;
using Application.Mappings;
using Domain.Interfaces;

namespace Application.Services;

public sealed class ExternalMovieService : IExternalMovieService
{
    private readonly IExternalMovieHandler _externalMovieHandler;

    private const int MinimumTitleLength = 2;
    private const string UnavailableMessage =
        "No se pudo consultar TMDB. Probá de nuevo en unos minutos o cargá la película a mano.";

    public ExternalMovieService(IExternalMovieHandler externalMovieHandler)
    {
        _externalMovieHandler = externalMovieHandler;
    }

    public async Task<ServiceResult<IReadOnlyList<ExternalMovieResponse>>> SearchAsync(string? title, CancellationToken ct)
    {
        var trimmed = title?.Trim() ?? string.Empty;
        if (trimmed.Length < MinimumTitleLength)
        {
            return ServiceResult.BadRequest($"Escribí al menos {MinimumTitleLength} letras del título para buscar.");
        }

        try
        {
            var movies = await _externalMovieHandler.SearchAsync(trimmed, ct);
            return movies.Select(m => m.ToResponse()).ToList();
        }
        catch (HttpRequestException)
        {
            return ServiceResult.Unavailable(UnavailableMessage);
        }
    }

    public async Task<ServiceResult<ExternalMovieResponse>> GetByIdAsync(int externalId, CancellationToken ct)
    {
        try
        {
            var movie = await _externalMovieHandler.GetByIdAsync(externalId, ct);
            return movie.ToResponse();
        }
        catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound)
        {
            return ServiceResult.NotFound("la película en TMDB", externalId);
        }
        catch (HttpRequestException)
        {
            return ServiceResult.Unavailable(UnavailableMessage);
        }
    }
}
