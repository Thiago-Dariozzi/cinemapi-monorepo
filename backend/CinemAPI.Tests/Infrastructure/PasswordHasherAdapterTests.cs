using Infrastructure.Security;

namespace CinemAPI.Tests.Infrastructure;

[Trait("Category", "Unit")]
public sealed class PasswordHasherAdapterTests
{
    private readonly PasswordHasherAdapter _sut = new();

    [Fact]
    public void Hash_OfAPassword_DoesNotContainItAndVerifiesIt()
    {
        var hash = _sut.Hash("Secreta-123");

        Assert.DoesNotContain("Secreta-123", hash, StringComparison.Ordinal);
        Assert.True(_sut.Verify(hash, "Secreta-123"));
        Assert.False(_sut.Verify(hash, "secreta-123"));
    }

    // Random salt: the same password never gives the same hash.
    [Fact]
    public void Hash_OfTheSamePasswordTwice_ReturnsDifferentHashes()
    {
        Assert.NotEqual(_sut.Hash("Secreta-123"), _sut.Hash("Secreta-123"));
    }
}
