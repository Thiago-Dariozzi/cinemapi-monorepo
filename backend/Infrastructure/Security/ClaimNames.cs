namespace Infrastructure.Security;

// Short claim names. MapInboundClaims = false keeps them as they are instead of mapping them to the ClaimTypes URIs.
public static class ClaimNames
{
    public const string Subject = "sub";
    public const string Email = "email";
    public const string Name = "name";
    public const string Role = "role";
}
