namespace Application.Interfaces;

// Application doesn't know ASP.NET Core Identity: the implementation (PasswordHasher<User>) is in Infrastructure.
public interface IPasswordHasher
{
    string Hash(string password);
    bool Verify(string passwordHash, string password);
}
