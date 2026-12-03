namespace Infrastructure.ExternalServices;

// Resilience settings of an external provider, one per vendor (the "Tmdb" section of appsettings.json).
public sealed class ApiClientConfiguration
{
    public int RetryCount { get; set; }
    public int RetryAttemptInSeconds { get; set; }
    public int HandledEventsAllowedBeforeBreaking { get; set; }
    public int DurationOfBreakInSeconds { get; set; }
}
