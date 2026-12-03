using System.Security.Claims;
using Application.Interfaces;
using Microsoft.AspNetCore.Http;

namespace Infrastructure.Security;

// Reads the user from the claims of the already validated token. Only used from [Authorize] endpoints:
// asking for the Id outside an authenticated request is a programming error, not a client one.
public sealed class HttpCurrentUser : ICurrentUser
{
    private readonly IHttpContextAccessor _accessor;

    public HttpCurrentUser(IHttpContextAccessor accessor)
    {
        _accessor = accessor;
    }

    public Guid Id => Guid.TryParse(Principal.FindFirstValue(ClaimNames.Subject), out var id)
        ? id
        : throw new InvalidOperationException("La request no está autenticada.");

    public string Role => Principal.FindFirstValue(ClaimNames.Role) ?? string.Empty;

    private ClaimsPrincipal Principal =>
        _accessor.HttpContext?.User ?? throw new InvalidOperationException("No hay una request en curso.");
}
