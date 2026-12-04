using Application;
using Application.Interfaces;
using Infrastructure;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace CinemAPI.Tests.Application;

[Trait("Category", "Unit")]
public sealed class DependencyInjectionTests
{
    [Fact]
    public void AddApplication_ForEveryServiceInterface_RegistersAnImplementation()
    {
        var registered = new ServiceCollection().AddApplication().Select(d => d.ServiceType).ToList();

        var serviceInterfaces = typeof(IMovieService).Assembly.GetTypes()
            .Where(t => t.IsInterface && t.Name.EndsWith("Service", StringComparison.Ordinal))
            .ToList();

        Assert.NotEmpty(serviceInterfaces);
        Assert.All(serviceInterfaces, i => Assert.Contains(i, registered));
    }

    // ValidateOnBuild builds every service without connecting to the database: it catches an unregistered repository.
    // AddLogging and AddRouting stand in for what the web host gives to authentication and authorization.
    [Fact]
    public void AddApplicationAndInfrastructure_WithInMemoryConfiguration_ResolvesTheWholeGraph()
    {
        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["ConnectionStrings:CinemaConnection"] = "Server=localhost;Database=NoSeUsa",
                ["Jwt:Issuer"] = "CinemAPI",
                ["Jwt:Audience"] = "CinemAPI",
                ["Jwt:Key"] = "clave-de-pruebas-de-al-menos-32-bytes!!",
                ["Tmdb:RetryCount"] = "3",
                ["Tmdb:RetryAttemptInSeconds"] = "1",
                ["Tmdb:HandledEventsAllowedBeforeBreaking"] = "5",
                ["Tmdb:DurationOfBreakInSeconds"] = "30",
            })
            .Build();
        var services = new ServiceCollection().AddLogging().AddRouting().AddApplication().AddInfrastructure(configuration);

        using var provider = services.BuildServiceProvider(new ServiceProviderOptions { ValidateOnBuild = true, ValidateScopes = true });
        using var scope = provider.CreateScope();

        Assert.NotNull(scope.ServiceProvider.GetRequiredService<IShowtimeService>());
        Assert.NotNull(scope.ServiceProvider.GetRequiredService<IAuthService>());
        Assert.NotNull(scope.ServiceProvider.GetRequiredService<ICurrentUser>());
        Assert.NotNull(scope.ServiceProvider.GetRequiredService<ITokenGenerator>());
        Assert.NotNull(scope.ServiceProvider.GetRequiredService<IExternalMovieService>());
    }
}
