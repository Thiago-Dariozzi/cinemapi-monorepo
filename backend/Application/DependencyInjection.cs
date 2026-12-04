using Application.Interfaces;
using Application.Services;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<IUserService, UserService>();
        services.AddScoped<IMovieService, MovieService>();
        services.AddScoped<IScreenService, ScreenService>();
        services.AddScoped<IShowtimeService, ShowtimeService>();
        services.AddScoped<IGenreService, GenreService>();
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IFeeService, FeeService>();
        services.AddScoped<IPurchaseService, PurchaseService>();
        services.AddScoped<IReportService, ReportService>();
        services.AddScoped<IExternalMovieService, ExternalMovieService>();

        // The clock for the purchase and cancellation rules; tests use a fixed one.
        services.TryAddSingleton(TimeProvider.System);

        return services;
    }
}
