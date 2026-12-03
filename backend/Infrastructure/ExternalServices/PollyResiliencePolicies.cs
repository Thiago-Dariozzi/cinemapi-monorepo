using Polly;
using Polly.Extensions.Http;

namespace Infrastructure.ExternalServices;

// Both policies handle the transient errors of HttpClient: network failure, 5xx and 408.
public static class PollyResiliencePolicies
{
    // Exponential backoff: waits RetryAttemptInSeconds, then twice that, then four times...
    public static IAsyncPolicy<HttpResponseMessage> GetRetryPolicy(ApiClientConfiguration configuration) =>
        HttpPolicyExtensions
            .HandleTransientHttpError()
            .WaitAndRetryAsync(
                configuration.RetryCount,
                attempt => TimeSpan.FromSeconds(configuration.RetryAttemptInSeconds * Math.Pow(2, attempt - 1)));

    // After HandledEventsAllowedBeforeBreaking failures in a row the circuit opens and calls fail right away
    // (BrokenCircuitException) for DurationOfBreakInSeconds; then one trial call decides whether it closes again.
    public static IAsyncPolicy<HttpResponseMessage> GetCircuitBreakerPolicy(ApiClientConfiguration configuration) =>
        HttpPolicyExtensions
            .HandleTransientHttpError()
            .CircuitBreakerAsync(
                configuration.HandledEventsAllowedBeforeBreaking,
                TimeSpan.FromSeconds(configuration.DurationOfBreakInSeconds));
}
