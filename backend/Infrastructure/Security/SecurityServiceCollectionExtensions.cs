using System.Security.Claims;
using System.Text;
using Application.Interfaces;
using Domain.Entities;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace Infrastructure.Security;

public static class SecurityServiceCollectionExtensions
{
    private const int MinimumKeyBytes = 32;

    // Password hashing, JWT, role policies and the current user. An invalid configuration stops the startup
    // with a message saying what is missing, instead of failing on the first login.
    public static IServiceCollection AddSecurity(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddSingleton<IPasswordHasher, PasswordHasherAdapter>();

        services.AddOptions<JwtOptions>()
            .Bind(configuration.GetSection(JwtOptions.SectionName))
            .Validate(o => !string.IsNullOrWhiteSpace(o.Issuer) && !string.IsNullOrWhiteSpace(o.Audience),
                "Faltan Jwt:Issuer y Jwt:Audience en la configuración.")
            .Validate(o => Encoding.UTF8.GetByteCount(o.Key) >= MinimumKeyBytes,
                $"Jwt:Key debe tener al menos {MinimumKeyBytes} bytes. En desarrollo: " +
                "dotnet user-secrets set \"Jwt:Key\" \"...\" --project WebApi (ver README).")
            .Validate(o => o.ExpirationHours > 0, "Jwt:ExpirationHours debe ser mayor a 0.")
            .ValidateOnStart();

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer();
        services.AddOptions<JwtBearerOptions>(JwtBearerDefaults.AuthenticationScheme)
            .Configure<IOptions<JwtOptions>>((bearer, jwtOptions) =>
            {
                var jwt = jwtOptions.Value;
                bearer.MapInboundClaims = false;
                bearer.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidIssuer = jwt.Issuer,
                    ValidAudience = jwt.Audience,
                    IssuerSigningKey = jwt.CreateSigningKey(),
                    NameClaimType = ClaimNames.Name,
                    RoleClaimType = ClaimNames.Role,
                    ClockSkew = TimeSpan.FromMinutes(1),
                };
                bearer.Events = new JwtBearerEvents { OnTokenValidated = RejectOutdatedTokenAsync };
            });

        services.AddAuthorizationBuilder()
            .AddPolicy(Policies.Staff, policy => policy.RequireRole(Roles.Admin, Roles.SuperAdmin))
            .AddPolicy(Policies.SuperAdminOnly, policy => policy.RequireRole(Roles.SuperAdmin))
            .AddPolicy(Policies.ClientOnly, policy => policy.RequireRole(Roles.Client));

        services.AddHttpContextAccessor();
        services.AddScoped<ICurrentUser, HttpCurrentUser>();
        services.AddSingleton<ITokenGenerator, JwtTokenGenerator>();
        services.TryAddSingleton(TimeProvider.System);

        return services;
    }

    // A deactivated user, or one whose role changed, can't use that token anymore (401: the front end
    // closes the session and asks to log in again, which issues a token with the new role).
    private static async Task RejectOutdatedTokenAsync(TokenValidatedContext context)
    {
        var subject = context.Principal?.FindFirstValue(ClaimNames.Subject);
        var tokenRole = context.Principal?.FindFirstValue(ClaimNames.Role);
        var authService = context.HttpContext.RequestServices.GetRequiredService<IAuthService>();
        var currentRole = Guid.TryParse(subject, out var userId)
            ? await authService.GetActiveRoleAsync(userId, context.HttpContext.RequestAborted)
            : null;
        if (currentRole is null || currentRole != tokenRole)
        {
            context.Fail("El usuario fue dado de baja o cambió de rol.");
        }
    }
}
