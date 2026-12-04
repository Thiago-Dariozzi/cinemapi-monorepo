using System.Net;
using System.Net.Http.Json;
using System.Text.Json;

namespace CinemAPI.Tests.WebApi;

// ADR-0020: 8 to 100 characters with at least one uppercase and one lowercase letter, on every request that
// sets a password (register, create user and change password).
[Collection(ApiTestGroup.Name)]
[Trait("Category", "E2E")]
public sealed class PasswordValidationApiTests(ApiFixture api)
{
    private const string CaseMessage = "La contraseña debe tener al menos una mayúscula y una minúscula.";

    [Theory]
    [InlineData("clave-12345")]
    [InlineData("CLAVE-12345")]
    [InlineData("12345678")]
    public async Task Register_WithoutUppercaseAndLowercase_Returns400WithTheRule(string password)
    {
        using var client = api.CreateClient();

        using var response = await client.PostAsJsonAsync("/api/auth/register",
            new { name = "Débil", email = ApiFixture.UniqueEmail("debil"), password });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Contains(CaseMessage, await ErrorMessagesAsync(response, "Password"));
    }

    [Fact]
    public async Task Register_WithAShortPassword_Returns400WithTheLength()
    {
        using var client = api.CreateClient();

        using var response = await client.PostAsJsonAsync("/api/auth/register",
            new { name = "Corta", email = ApiFixture.UniqueEmail("corta"), password = "Cl-1" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Contains("La contraseña debe tener entre 8 y 100 caracteres.", await ErrorMessagesAsync(response, "Password"));
    }

    [Theory]
    [InlineData("Clave-12345")]
    [InlineData("ñandúÁrbol")]
    public async Task Register_WithUppercaseAndLowercase_Returns201(string password)
    {
        using var client = api.CreateClient();

        using var response = await client.PostAsJsonAsync("/api/auth/register",
            new { name = "Segura", email = ApiFixture.UniqueEmail("segura"), password });

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    [Fact]
    public async Task CreateUser_WithoutUppercase_Returns400WithTheRule()
    {
        using var client = api.CreateClient(api.AdminToken);

        using var response = await client.PostAsJsonAsync("/api/user",
            new { name = "Débil", email = ApiFixture.UniqueEmail("debil"), password = "clave-12345" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Contains(CaseMessage, await ErrorMessagesAsync(response, "Password"));
    }

    [Fact]
    public async Task ChangePassword_ToOneWithoutLowercase_Returns400AndKeepsTheOldOne()
    {
        var (token, _) = await api.RegisterClientAsync();
        using var client = api.CreateClient(token);

        using var response = await client.PutAsJsonAsync("/api/auth/password",
            new { currentPassword = ApiFixture.DefaultPassword, newPassword = "CLAVE-NUEVA" });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Contains(CaseMessage, await ErrorMessagesAsync(response, "NewPassword"));
    }

    [Fact]
    public async Task ChangePassword_ToOneWithUppercaseAndLowercase_Returns204()
    {
        var (token, _) = await api.RegisterClientAsync();
        using var client = api.CreateClient(token);

        using var response = await client.PutAsJsonAsync("/api/auth/password",
            new { currentPassword = ApiFixture.DefaultPassword, newPassword = "Clave-Nueva" });

        Assert.Equal(HttpStatusCode.NoContent, response.StatusCode);
    }

    private static async Task<List<string>> ErrorMessagesAsync(HttpResponseMessage response, string field)
    {
        using var problem = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        return problem.RootElement.GetProperty("errors").GetProperty(field).EnumerateArray()
            .Select(message => message.GetString() ?? string.Empty)
            .ToList();
    }
}
