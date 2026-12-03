using System.Net.Http.Headers;
using Domain.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Infrastructure.ExternalServices;

public static class ExternalServicesServiceCollectionExtensions
{
    // One named client per provider, with its retry and circuit breaker. The token lives in user-secrets
    // (Tmdb:Token); without it the API still starts and the search answers 503.
    public static IServiceCollection AddExternalServices(this IServiceCollection services, IConfiguration configuration)
    {
        var tmdbConfiguration = configuration.GetSection("Tmdb").Get<ApiClientConfiguration>()
            ?? throw new InvalidOperationException("Falta la sección 'Tmdb' en appsettings.json.");
        var tmdbToken = configuration["Tmdb:Token"];

        services.AddHttpClient(TmdbHandler.HttpClientName, client =>
            {
                client.BaseAddress = new Uri(TmdbHandler.BaseAddress);
                if (!string.IsNullOrWhiteSpace(tmdbToken))
                {
                    client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", tmdbToken);
                }
            })
            .AddPolicyHandler(PollyResiliencePolicies.GetRetryPolicy(tmdbConfiguration))
            .AddPolicyHandler(PollyResiliencePolicies.GetCircuitBreakerPolicy(tmdbConfiguration));

        services.AddScoped<IExternalMovieHandler, TmdbHandler>();

        return services;
    }
}
