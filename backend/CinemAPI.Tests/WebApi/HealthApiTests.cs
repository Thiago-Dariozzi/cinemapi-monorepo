using System.Net;

namespace CinemAPI.Tests.WebApi;

[Collection(ApiTestGroup.Name)]
[Trait("Category", "E2E")]
public sealed class HealthApiTests(ApiFixture api)
{
    [Fact]
    public async Task Health_WithoutToken_ReturnsHealthy()
    {
        using var client = api.CreateClient();

        using var response = await client.GetAsync(new Uri("/api/health", UriKind.Relative));

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/plain", response.Content.Headers.ContentType?.MediaType);
        Assert.Equal("Healthy", await response.Content.ReadAsStringAsync());
    }
}
