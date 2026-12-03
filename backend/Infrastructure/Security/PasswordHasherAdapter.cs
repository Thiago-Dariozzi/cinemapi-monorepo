using Domain.Entities;
using Microsoft.AspNetCore.Identity;

namespace Infrastructure.Security;

// PasswordHasher<User> from Microsoft.Extensions.Identity.Core: PBKDF2 with a random salt and the versioned
// ASP.NET Identity format, without bringing in the rest of Identity.
public sealed class PasswordHasherAdapter : global::Application.Interfaces.IPasswordHasher
{
    // The default implementation doesn't use the user in the computation.
    private static readonly User NoUser = new();

    private readonly PasswordHasher<User> _hasher = new();

    public string Hash(string password) => _hasher.HashPassword(NoUser, password);

    public bool Verify(string passwordHash, string password) =>
        _hasher.VerifyHashedPassword(NoUser, passwordHash, password) != PasswordVerificationResult.Failed;
}
