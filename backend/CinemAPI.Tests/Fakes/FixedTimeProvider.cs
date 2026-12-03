namespace CinemAPI.Tests.Fakes;

// Fixed clock for the time rules ("already started", "2 hours before"). UTC zone: the service's local time is
// exactly Now.
public sealed class FixedTimeProvider(DateTime now) : TimeProvider
{
    public DateTime Now { get; set; } = now;

    public override TimeZoneInfo LocalTimeZone => TimeZoneInfo.Utc;

    public override DateTimeOffset GetUtcNow() => new(DateTime.SpecifyKind(Now, DateTimeKind.Utc));
}
