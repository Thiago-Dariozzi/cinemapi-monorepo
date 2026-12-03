using System.Net;
using Domain.Interfaces;
using Domain.Models;

namespace CinemAPI.Tests.Fakes;

// TMDB without the network: answers with the seeded movies, or fails like HttpClient when FailWith is set.
public sealed class FakeExternalMovieHandler : IExternalMovieHandler
{
    public static readonly ExternalMovie Matrix =
        new(603, "Matrix", "Un hacker descubre la verdad.", 136, new DateOnly(1999, 3, 30), "https://image.tmdb.org/t/p/w500/matrix.jpg");

    public List<ExternalMovie> Movies { get; } = [Matrix];
    public HttpStatusCode? FailWith { get; set; }
    public string? LastSearchedTitle { get; private set; }

    public Task<IReadOnlyList<ExternalMovie>> SearchAsync(string title, CancellationToken ct)
    {
        LastSearchedTitle = title;
        ThrowIfFailing();
        IReadOnlyList<ExternalMovie> found = Movies
            .Where(m => m.Title.Contains(title, StringComparison.OrdinalIgnoreCase))
            .Select(m => m with { DurationMinutes = null })
            .ToList();
        return Task.FromResult(found);
    }

    public Task<ExternalMovie> GetByIdAsync(int externalId, CancellationToken ct)
    {
        ThrowIfFailing();
        var movie = Movies.FirstOrDefault(m => m.ExternalId == externalId)
            ?? throw new HttpRequestException("Not found", null, HttpStatusCode.NotFound);
        return Task.FromResult(movie);
    }

    private void ThrowIfFailing()
    {
        if (FailWith is { } status)
        {
            throw new HttpRequestException("Fake failure", null, status);
        }
    }
}
