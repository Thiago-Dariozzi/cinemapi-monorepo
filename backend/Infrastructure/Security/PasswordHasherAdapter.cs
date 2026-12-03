using Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace Infrastructure.Security;

// PasswordHasher<User> from Microsoft.Extensions.Identity.Core: PBKDF2 with a random salt and the versioned
// ASP.NET Identity format, without bringing in the rest of Identity.
public sealed class PasswordHasherAdapter : global::Application.Interfaces.IPasswordHasher
{
    // Every v3 hash starts with byte 0x01 followed by the big-endian PRF: "AQAAAA" in base64.
    internal const string HashPrefix = "AQAAAA";

    // The default implementation doesn't use the user in the computation.
    private static readonly User NoUser = new();

    private readonly PasswordHasher<User> _hasher = new();

    public string Hash(string password) => _hasher.HashPassword(NoUser, password);

    public bool Verify(string passwordHash, string password) =>
        IsHash(passwordHash) && _hasher.VerifyHashedPassword(NoUser, passwordHash, password) != PasswordVerificationResult.Failed;

    // Tells a hash apart from an old plain-text password: valid base64 with the version 3 marker and the
    // format's minimum length (marker + PRF + iterations + salt length).
    internal static bool IsHash(string value)
    {
        if (!value.StartsWith(HashPrefix, StringComparison.Ordinal))
        {
            return false;
        }

        var buffer = new byte[value.Length];
        return Convert.TryFromBase64String(value, buffer, out var written) && written > 13 && buffer[0] == 0x01;
    }
}
