using System.Globalization;
using System.Net.Http.Json;
using System.Text.Json;
using Domain.Interfaces;
using Domain.Models;
using Microsoft.Extensions.Logging;
using Polly.CircuitBreaker;

namespace Infrastructure.ExternalServices;

// TMDB (The Movie Database) API v3, through the "tmdb" named client registered in AddExternalServices.
public sealed class TmdbHandler : IExternalMovieHandler
{
    private readonly IHttpClientFactory _httpClientFactory;
    private readonly ILogger<TmdbHandler> _logger;

    public const string HttpClientName = "tmdb";
    public const string BaseAddress = "https://api.themoviedb.org/3/";

    private const string ImageBaseAddress = "https://image.tmdb.org/t/p/w500";
    private const string Language = "es-MX";
    private const int MaxResults = 10;

    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower,
    };

    public TmdbHandler(IHttpClientFactory httpClientFactory, ILogger<TmdbHandler> logger)
    {
        _httpClientFactory = httpClientFactory;
        _logger = logger;
    }

    public async Task<IReadOnlyList<ExternalMovie>> SearchAsync(string title, CancellationToken ct)
    {
        var path = $"search/movie?query={Uri.EscapeDataString(title)}&language={Language}&include_adult=false";
        var response = await GetAsync<TmdbSearchResponse>(path, ct);
        return response.Results.Take(MaxResults).Select(ToExternalMovie).ToList();
    }

    public async Task<ExternalMovie> GetByIdAsync(int externalId, CancellationToken ct) =>
        ToExternalMovie(await GetAsync<TmdbMovie>($"movie/{externalId}?language={Language}", ct));

    private async Task<T> GetAsync<T>(string path, CancellationToken ct)
    {
        var client = _httpClientFactory.CreateClient(HttpClientName);
        try
        {
            using var response = await client.GetAsync(new Uri(path, UriKind.Relative), ct);
            if (!response.IsSuccessStatusCode)
            {
                // 401: the token in Tmdb:Token is missing or wrong.
                _logger.LogWarning("TMDB answered {StatusCode} to {Path}", (int)response.StatusCode, path);
                response.EnsureSuccessStatusCode();
            }

            return await response.Content.ReadFromJsonAsync<T>(JsonOptions, ct)
                ?? throw new HttpRequestException("TMDB answered with an empty body.");
        }
        catch (BrokenCircuitException ex)
        {
            _logger.LogWarning("TMDB circuit is open; {Path} was not sent", path);
            throw new HttpRequestException("TMDB circuit is open.", ex);
        }
        catch (TaskCanceledException ex) when (!ct.IsCancellationRequested)
        {
            _logger.LogWarning("TMDB timed out on {Path}", path);
            throw new HttpRequestException("TMDB timed out.", ex);
        }
    }

    private static ExternalMovie ToExternalMovie(TmdbMovie movie) =>
        new(
            movie.Id,
            movie.Title,
            string.IsNullOrWhiteSpace(movie.Overview) ? null : movie.Overview,
            movie.Runtime is > 0 ? movie.Runtime : null,
            DateOnly.TryParseExact(movie.ReleaseDate, "yyyy-MM-dd", CultureInfo.InvariantCulture, DateTimeStyles.None, out var date)
                ? date
                : null,
            string.IsNullOrEmpty(movie.PosterPath) ? null : ImageBaseAddress + movie.PosterPath);

    private sealed record TmdbSearchResponse(IReadOnlyList<TmdbMovie> Results);

    private sealed record TmdbMovie(int Id, string Title, string? Overview, int? Runtime, string? ReleaseDate, string? PosterPath);
}
