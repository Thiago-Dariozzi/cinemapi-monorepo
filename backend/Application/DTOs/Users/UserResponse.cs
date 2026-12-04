namespace Application.DTOs.Users;

public sealed record UserResponse(Guid Id, string Name, string Email, string Role, bool IsActive);
