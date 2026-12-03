using Microsoft.Extensions.Logging;

namespace Infrastructure.Data;

// Startup log messages generated at compile time (no boxing or message formatting when the level is disabled).
internal static partial class DataInitializerLog
{
    [LoggerMessage(Level = LogLevel.Warning, Message = "No había ningún SuperAdmin activo: se creó o recuperó {Email} desde la configuración.")]
    public static partial void SuperAdminSeeded(this ILogger logger, string email);

    [LoggerMessage(Level = LogLevel.Warning, Message = "Falta DemoUsers:Password en la configuración: no se crean los usuarios demo (ver README).")]
    public static partial void DemoPasswordMissing(this ILogger logger);
}
