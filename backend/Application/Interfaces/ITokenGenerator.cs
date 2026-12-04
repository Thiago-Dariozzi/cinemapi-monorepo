using Domain.Entities;

namespace Application.Interfaces;

public sealed record AccessToken(string Token, DateTime ExpiresAt);

// The JWT implementation lives in Infrastructure/Security.
public interface ITokenGenerator
{
    AccessToken Create(User user);
}
