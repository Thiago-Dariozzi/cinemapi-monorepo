namespace Domain.Entities;

// Stored as text in Users.Role and sent in the "role" claim of the JWT.
public static class Roles
{
    public const string SuperAdmin = "SuperAdmin";
    public const string Admin = "Admin";
    public const string Client = "Client";

    public static bool IsStaff(string role) => role is SuperAdmin or Admin;
}
