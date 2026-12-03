using System.Net;
using System.Text;
using Domain.Interfaces;
using Infrastructure.ExternalServices;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Http;

namespace CinemAPI.Tests.Infrastructure;

// The handler as AddExternalServices registers it (named client + Polly), with TMDB replaced by canned answers.
[Trait("Category", "Unit")]
public sealed class TmdbHandlerTests : IDisposable
{
    private const string SearchJson = """
        {"page":1,"results":[
          {"id":603,"title":"Matrix","overview":"Un hacker descubre la verdad.","release_date":"1999-03-30","poster_path":"/matrix.jpg"},
          {"id":604,"title":"Matrix Recargado","overview":"","release_date":"","poster_path":null}
        ]}
        """;

    private const string DetailJson = """
        {"id":603,"title":"Matrix","overview":"Un hacker descubre la verdad.","runtime":136,"release_date":"1999-03-30","poster_path":"/matrix.jpg"}
        """;

    private readonly StubHttpMessageHandler _tmdb = new();
    private readonly List<ServiceProvider> _providers = [];

    public void Dispose()
    {
        _providers.ForEach(p => p.Dispose());
        _tmdb.Dispose();
    }

    [Fact]
    public async Task Search_WithSpecialCharacters_MapsTheResultsAndSendsTheEscapedTitle()
    {
        _tmdb.Enqueue(HttpStatusCode.OK, SearchJson);

        var movies = await CreateSut().SearchAsync("el señor & los anillos", CancellationToken.None);

        Assert.Equal(2, movies.Count);
        var matrix = movies[0];
        Assert.Equal(603, matrix.ExternalId);
        Assert.Equal("Un hacker descubre la verdad.", matrix.Synopsis);
        Assert.Equal(new DateOnly(1999, 3, 30), matrix.ReleaseDate);
        Assert.Equal("https://image.tmdb.org/t/p/w500/matrix.jpg", matrix.PosterUrl);
        Assert.Null(matrix.DurationMinutes);

        var withoutData = movies[1];
        Assert.Null(withoutData.Synopsis);
        Assert.Null(withoutData.ReleaseDate);
        Assert.Null(withoutData.PosterUrl);

        var request = Assert.Single(_tmdb.Requests);
        Assert.Equal("https://api.themoviedb.org/3/search/movie", request.GetLeftPart(UriPartial.Path));
        Assert.Contains("query=el%20se%C3%B1or%20%26%20los%20anillos", request.Query, StringComparison.Ordinal);
    }

    [Fact]
    public async Task GetById_WhenTmdbAnswers_ReturnsTheDuration()
    {
        _tmdb.Enqueue(HttpStatusCode.OK, DetailJson);

        var movie = await CreateSut().GetByIdAsync(603, CancellationToken.None);

        Assert.Equal(136, movie.DurationMinutes);
        Assert.Equal("https://api.themoviedb.org/3/movie/603", Assert.Single(_tmdb.Requests).GetLeftPart(UriPartial.Path));
    }

    [Fact]
    public async Task GetById_WhenTmdbAnswers404_ThrowsWithThatStatusAndDoesNotRetry()
    {
        _tmdb.Enqueue(HttpStatusCode.NotFound, """{"status_code":34}""");

        var error = await Assert.ThrowsAsync<HttpRequestException>(() => CreateSut().GetByIdAsync(1, CancellationToken.None));

        Assert.Equal(HttpStatusCode.NotFound, error.StatusCode);
        Assert.Single(_tmdb.Requests);
    }

    [Fact]
    public async Task Search_AfterTransientErrors_RetriesAndSucceeds()
    {
        _tmdb.Enqueue(HttpStatusCode.ServiceUnavailable, "{}");
        _tmdb.Enqueue(HttpStatusCode.InternalServerError, "{}");
        _tmdb.Enqueue(HttpStatusCode.OK, SearchJson);

        var movies = await CreateSut(retryCount: 2).SearchAsync("matrix", CancellationToken.None);

        Assert.Equal(2, movies.Count);
        Assert.Equal(3, _tmdb.Requests.Count);
    }

    [Fact]
    public async Task Search_WhenTheRetriesRunOut_ThrowsHttpRequestException()
    {
        _tmdb.AlwaysAnswer(HttpStatusCode.ServiceUnavailable);

        var error = await Assert.ThrowsAsync<HttpRequestException>(() => CreateSut(retryCount: 2).SearchAsync("matrix", CancellationToken.None));

        Assert.Equal(HttpStatusCode.ServiceUnavailable, error.StatusCode);
        Assert.Equal(3, _tmdb.Requests.Count);
    }

    // With the circuit open, TMDB isn't called at all and the handler still throws HttpRequestException.
    [Fact]
    public async Task Search_AfterTooManyFailures_OpensTheCircuitAndStopsCallingTmdb()
    {
        _tmdb.AlwaysAnswer(HttpStatusCode.ServiceUnavailable);
        var sut = CreateSut(retryCount: 0, failuresBeforeBreaking: 2);
        await Assert.ThrowsAsync<HttpRequestException>(() => sut.SearchAsync("matrix", CancellationToken.None));
        await Assert.ThrowsAsync<HttpRequestException>(() => sut.SearchAsync("matrix", CancellationToken.None));

        var error = await Assert.ThrowsAsync<HttpRequestException>(() => sut.SearchAsync("matrix", CancellationToken.None));

        Assert.Null(error.StatusCode);
        Assert.Equal(2, _tmdb.Requests.Count);
    }

    [Fact]
    public async Task Search_WithAConfiguredToken_SendsItAsBearer()
    {
        _tmdb.Enqueue(HttpStatusCode.OK, SearchJson);

        await CreateSut(token: "token-de-prueba").SearchAsync("matrix", CancellationToken.None);

        Assert.Equal("Bearer token-de-prueba", Assert.Single(_tmdb.Authorizations));
    }

    private IExternalMovieHandler CreateSut(int retryCount = 0, int failuresBeforeBreaking = 5, string? token = null)
    {
        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Tmdb:RetryCount"] = retryCount.ToString(System.Globalization.CultureInfo.InvariantCulture),
                ["Tmdb:RetryAttemptInSeconds"] = "0",
                ["Tmdb:HandledEventsAllowedBeforeBreaking"] = failuresBeforeBreaking.ToString(System.Globalization.CultureInfo.InvariantCulture),
                ["Tmdb:DurationOfBreakInSeconds"] = "30",
                ["Tmdb:Token"] = token,
            })
            .Build();
        var services = new ServiceCollection().AddLogging().AddExternalServices(configuration);
        services.Configure<HttpClientFactoryOptions>(TmdbHandler.HttpClientName, options =>
            options.HttpMessageHandlerBuilderActions.Add(builder => builder.PrimaryHandler = _tmdb));

        var provider = services.BuildServiceProvider();
        _providers.Add(provider);
        return provider.GetRequiredService<IExternalMovieHandler>();
    }

    private sealed class StubHttpMessageHandler : HttpMessageHandler
    {
        private readonly Queue<(HttpStatusCode Status, string Body)> _answers = new();
        private HttpStatusCode? _always;

        public List<Uri> Requests { get; } = [];
        public List<string> Authorizations { get; } = [];

        public void Enqueue(HttpStatusCode status, string body) => _answers.Enqueue((status, body));

        public void AlwaysAnswer(HttpStatusCode status) => _always = status;

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            Requests.Add(request.RequestUri!);
            if (request.Headers.Authorization is { } authorization)
            {
                Authorizations.Add(authorization.ToString());
            }

            var (status, body) = _always is { } always ? (always, "{}") : _answers.Dequeue();
            return Task.FromResult(new HttpResponseMessage(status)
            {
                Content = new StringContent(body, Encoding.UTF8, "application/json"),
            });
        }
    }
}
