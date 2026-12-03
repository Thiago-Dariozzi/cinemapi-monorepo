using Application.Interfaces;
using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Data;

// Runs when the API starts. The initial SuperAdmin is ensured in every environment (idempotent); demo data
// only in Development.
public static class DataInitializer
{
    private const int MinimumPasswordLength = 8;

    public static async Task InitializeAsync(IServiceProvider services, bool seedDemoData, CancellationToken ct = default)
    {
        await using var scope = services.CreateAsyncScope();
        var provider = scope.ServiceProvider;
        var context = provider.GetRequiredService<CinemAPIContext>();
        var hasher = provider.GetRequiredService<IPasswordHasher>();
        var configuration = provider.GetRequiredService<IConfiguration>();
        var logger = provider.GetRequiredService<ILoggerFactory>().CreateLogger(typeof(DataInitializer).FullName!);

        await EnsureSuperAdminAsync(context, hasher, configuration, logger, ct);

        if (seedDemoData)
        {
            await DbSeeder.SeedAsync(context, hasher, configuration, logger, ct);
        }
    }

    // Without an active SuperAdmin nobody could create Admins or fees: it is created (or recovered) from the
    // configured credentials, which live in user-secrets during development (see README).
    private static async Task EnsureSuperAdminAsync(
        CinemAPIContext context, IPasswordHasher hasher, IConfiguration configuration, ILogger logger, CancellationToken ct)
    {
        if (await context.Users.AnyAsync(u => u.Role == Roles.SuperAdmin, ct))
        {
            return;
        }

        var section = configuration.GetSection("SeedSuperAdmin");
        var email = section["Email"]?.Trim();
        var password = section["Password"];
        if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password) || password.Length < MinimumPasswordLength)
        {
            throw new InvalidOperationException(
                "No hay ningún SuperAdmin activo y faltan SeedSuperAdmin:Email y SeedSuperAdmin:Password " +
                $"(mínimo {MinimumPasswordLength} caracteres) en la configuración. En desarrollo: " +
                "dotnet user-secrets set \"SeedSuperAdmin:Email\" \"...\" --project WebApi (ver README).");
        }

        // If the email already exists (for example, the SuperAdmin was deactivated) that account is recovered
        // instead of hitting the unique index.
        var user = await context.Users.IgnoreQueryFilters().FirstOrDefaultAsync(u => u.Email == email, ct);
        if (user is null)
        {
            user = new User { Id = Guid.NewGuid(), Email = email };
            context.Users.Add(user);
        }

        user.Name = section["Name"] ?? "Super Admin";
        user.Role = Roles.SuperAdmin;
        user.IsActive = true;
        user.PasswordHash = hasher.Hash(password);
        await context.SaveChangesAsync(ct);
        logger.SuperAdminSeeded(email);
    }
}
