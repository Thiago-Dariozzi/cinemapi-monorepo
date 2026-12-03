using Application.Interfaces;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

// User rules shared by the public sign-up (AuthService) and the staff CRUD (UserService).
internal static class UserRules
{
    private const string DuplicateEmailMessage = "Ya existe un usuario con ese email.";

    // Deactivated users count too: the unique index on Email includes them.
    public static async Task<ServiceResult> CheckEmailIsFreeAsync(IUserRepository users, string email, Guid? excludeId, CancellationToken ct) =>
        await users.EmailExistsAsync(email, excludeId, ct)
            ? ServiceResult.Conflict(DuplicateEmailMessage)
            : ServiceResult.Ok();

    // Two concurrent sign-ups with the same email can both pass the check above: the unique index decides
    // and the same 409 is returned.
    public static async Task<ServiceResult> SaveAsync(IUnitOfWork unitOfWork, CancellationToken ct) =>
        await unitOfWork.TrySaveChangesAsync(ct)
            ? ServiceResult.Ok()
            : ServiceResult.Conflict(DuplicateEmailMessage);

    // Which roles each staff role can see and manage. Nobody creates or edits SuperAdmins through the API:
    // the first one comes from the seed.
    public static IReadOnlyList<string> VisibleRoles(string actorRole) => actorRole switch
    {
        Roles.SuperAdmin => [Roles.SuperAdmin, Roles.Admin, Roles.Client],
        Roles.Admin => [Roles.Client],
        _ => [],
    };

    public static IReadOnlyList<string> ManageableRoles(string actorRole) => actorRole switch
    {
        Roles.SuperAdmin => [Roles.Admin, Roles.Client],
        Roles.Admin => [Roles.Client],
        _ => [],
    };
}
