using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace Infrastructure.Security;

// "Jwt" configuration section. Key lives in user-secrets during development, never in appsettings.
public sealed class JwtOptions
{
    public const string SectionName = "Jwt";

    public string Issuer { get; set; } = string.Empty;
    public string Audience { get; set; } = string.Empty;
    public string Key { get; set; } = string.Empty;
    public int ExpirationHours { get; set; } = 8;

    public SymmetricSecurityKey CreateSigningKey() => new(Encoding.UTF8.GetBytes(Key));
}
