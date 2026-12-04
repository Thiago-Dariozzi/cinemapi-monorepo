namespace Infrastructure.Security;

public static class Policies
{
    // Admin and SuperAdmin.
    public const string Staff = "Staff";
    public const string SuperAdminOnly = "SuperAdminOnly";
    public const string ClientOnly = "ClientOnly";
}
