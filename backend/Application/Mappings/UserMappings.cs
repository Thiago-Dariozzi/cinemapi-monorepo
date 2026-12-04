using Application.DTOs.Users;
using Domain.Entities;

namespace Application.Mappings;

// No ToEntity: the service builds the user because it needs the hash and the validated role.
public static class UserMappings
{
    public static UserResponse ToResponse(this User user) => new(user.Id, user.Name, user.Email, user.Role, user.IsActive);

    public static void ApplyTo(this UpdateUserRequest request, User user)
    {
        user.Name = request.Name.Trim();
    }
}
