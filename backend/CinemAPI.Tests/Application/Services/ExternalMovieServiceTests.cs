using System.Net;
using Application.Services;
using CinemAPI.Tests.Fakes;

namespace CinemAPI.Tests.Application.Services;

[Trait("Category", "Unit")]
public sealed class ExternalMovieServiceTests
{
    private readonly FakeExternalMovieHandler _handler = new();
    private readonly ExternalMovieService _sut;

    public ExternalMovieServiceTests() => _sut = new ExternalMovieService(_handler);

    [Fact]
    public async Task Search_WhenTheProviderFindsMovies_ReturnsThemWithoutDuration()
    {
        var movies = ResultAssert.Succeeds(await _sut.SearchAsync("matr", CancellationToken.None));

        var movie = Assert.Single(movies);
        Assert.Equal(603, movie.ExternalId);
        Assert.Equal("Matrix", movie.Title);
        Assert.Equal(new DateOnly(1999, 3, 30), movie.ReleaseDate);
        Assert.Equal(FakeExternalMovieHandler.Matrix.PosterUrl, movie.ImageUrl);
        Assert.Null(movie.DurationMinutes);
    }

    [Fact]
    public async Task Search_WithSurroundingSpaces_TrimsTheTitleBeforeAsking()
    {
        ResultAssert.Succeeds(await _sut.SearchAsync("  matrix  ", CancellationToken.None));

        Assert.Equal("matrix", _handler.LastSearchedTitle);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    [InlineData(" m ")]
    public async Task Search_WithLessThanTwoLetters_Returns400WithoutCallingTheProvider(string? title)
    {
        ResultAssert.Fails(await _sut.SearchAsync(title, CancellationToken.None), 400);

        Assert.Null(_handler.LastSearchedTitle);
    }

    [Theory]
    [InlineData(HttpStatusCode.ServiceUnavailable)]
    [InlineData(HttpStatusCode.Unauthorized)] // wrong or missing token: for the staff it's the same, TMDB doesn't answer
    public async Task Search_WhenTheProviderFails_Returns503(HttpStatusCode providerStatus)
    {
        _handler.FailWith = providerStatus;

        var error = ResultAssert.Fails(await _sut.SearchAsync("matrix", CancellationToken.None), 503);

        Assert.Contains("TMDB", error, StringComparison.Ordinal);
    }

    [Fact]
    public async Task GetById_WhenTheProviderHasIt_ReturnsTheMovieWithItsDuration()
    {
        var movie = ResultAssert.Succeeds(await _sut.GetByIdAsync(603, CancellationToken.None));

        Assert.Equal(136, movie.DurationMinutes);
        Assert.Equal("Un hacker descubre la verdad.", movie.Synopsis);
    }

    [Fact]
    public async Task GetById_WhenTheProviderDoesNotHaveIt_Returns404()
    {
        ResultAssert.Fails(await _sut.GetByIdAsync(999, CancellationToken.None), 404);
    }

    [Fact]
    public async Task GetById_WhenTheProviderFails_Returns503()
    {
        _handler.FailWith = HttpStatusCode.InternalServerError;

        ResultAssert.Fails(await _sut.GetByIdAsync(603, CancellationToken.None), 503);
    }
}
