using Application.DTOs.Auth;
using Application.Services;
using CinemAPI.Tests.Fakes;
using Domain.Entities;

namespace CinemAPI.Tests.Application.Services;

[Trait("Category", "Unit")]
public sealed class AuthServiceTests
{
    private static readonly CancellationToken Ct = CancellationToken.None;

    private readonly FakeUserRepository _users = new();
    private readonly FakeUnitOfWork _unitOfWork = new();
    private readonly FakeCurrentUser _currentUser = new();
    private readonly AuthService _sut;

    private readonly User _ana = new()
    {
        Id = Guid.NewGuid(),
        Name = "Ana",
        Email = "ana@cine.com",
        PasswordHash = "hash:secreta123",
        Role = Roles.Client,
    };

    public AuthServiceTests()
    {
        _users.Seed(_ana);
        _sut = new AuthService(_users, new FakePasswordHasher(), new FakeTokenGenerator(), _currentUser, _unitOfWork);
    }

    [Fact]
    public async Task Login_WithCorrectCredentials_ReturnsTokenAndUser()
    {
        var response = ResultAssert.Succeeds(await _sut.LoginAsync(new LoginRequest("ANA@cine.com ", "secreta123"), Ct));

        Assert.Equal($"token-de-{_ana.Id}", response.Token);
        Assert.Equal(FakeTokenGenerator.ExpiresAt, response.ExpiresAt);
        Assert.Equal((_ana.Id, Roles.Client), (response.User.Id, response.User.Role));
    }

    [Theory]
    [InlineData("ana@cine.com", "incorrecta")]
    [InlineData("nadie@cine.com", "secreta123")]
    public async Task Login_WithWrongEmailOrPassword_ReturnsTheSameUnauthorized(string email, string password)
    {
        var error = ResultAssert.Fails(await _sut.LoginAsync(new LoginRequest(email, password), Ct), 401);

        Assert.Equal("Email o contraseña incorrectos.", error);
    }

    [Fact]
    public async Task Login_WhenTheUserWasDeleted_ReturnsUnauthorized()
    {
        _ana.IsActive = false;

        ResultAssert.Fails(await _sut.LoginAsync(new LoginRequest(_ana.Email, "secreta123"), Ct), 401);
    }

    [Fact]
    public async Task Register_WithValidData_CreatesAClientWithAHashedPassword()
    {
        var response = ResultAssert.Succeeds(await _sut.RegisterAsync(new RegisterRequest(" Beto ", "beto@cine.com", "12345678"), Ct));

        var stored = Assert.Single(_users.Stored, u => u.Id == response.User.Id);
        Assert.Equal((Roles.Client, "Beto", "hash:12345678"), (stored.Role, stored.Name, stored.PasswordHash));
        Assert.Equal($"token-de-{stored.Id}", response.Token);
        Assert.Equal(1, _unitOfWork.SaveCount);
    }

    [Fact]
    public async Task Register_WithAnExistingEmail_ReturnsConflict()
    {
        var error = ResultAssert.Fails(await _sut.RegisterAsync(new RegisterRequest("Otra", "Ana@Cine.com", "12345678"), Ct), 409);

        Assert.Equal("Ya existe un usuario con ese email.", error);
        Assert.Equal(0, _unitOfWork.SaveCount);
    }

    // Two concurrent sign-ups pass the check and the unique index decides: 409, not 500.
    [Fact]
    public async Task Register_WhenTheUniqueIndexRejectsTheEmail_ReturnsConflict()
    {
        _unitOfWork.RejectByUniqueIndex = true;

        ResultAssert.Fails(await _sut.RegisterAsync(new RegisterRequest("Beto", "beto@cine.com", "12345678"), Ct), 409);
    }

    [Fact]
    public async Task ChangePassword_WithTheRightCurrentPassword_StoresTheNewHash()
    {
        _currentUser.As(_ana);

        ResultAssert.Succeeds(await _sut.ChangePasswordAsync(new ChangePasswordRequest("secreta123", "nueva-clave"), Ct));

        Assert.Equal("hash:nueva-clave", _ana.PasswordHash);
    }

    // 400 and not 401: a 401 would make the front end close the session of someone who only mistyped.
    [Fact]
    public async Task ChangePassword_WithAWrongCurrentPassword_ReturnsBadRequest()
    {
        _currentUser.As(_ana);

        ResultAssert.Fails(await _sut.ChangePasswordAsync(new ChangePasswordRequest("otra", "nueva-clave"), Ct), 400);
        Assert.Equal("hash:secreta123", _ana.PasswordHash);
    }

    [Fact]
    public async Task UpdateProfile_OfTheCurrentUser_ChangesOnlyTheName()
    {
        _currentUser.As(_ana);

        ResultAssert.Succeeds(await _sut.UpdateProfileAsync(new UpdateProfileRequest(" Ana María "), Ct));

        Assert.Equal(("Ana María", "ana@cine.com", Roles.Client), (_ana.Name, _ana.Email, _ana.Role));
    }
}
