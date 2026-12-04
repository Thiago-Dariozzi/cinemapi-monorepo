namespace Application.Services;

// Showtime.StartTime is stored in cinema local time (as the front end sends it), with no time zone. The
// "already started" and "2 hours before" rules compare against the server's local time, which is the cinema's.
internal static class CinemaClock
{
    public static DateTime Now(this TimeProvider timeProvider) => timeProvider.GetLocalNow().DateTime;
}
