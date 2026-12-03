using Infrastructure.Security;

namespace CinemAPI.Tests.Infrastructure;

public sealed class PasswordHasherAdapterTests
{
    private readonly PasswordHasherAdapter _sut = new();

    [Fact]
    public void Hash_DoesNotStoreThePasswordAndVerifiesIt()
    {
        var hash = _sut.Hash("Secreta-123");

        Assert.DoesNotContain("Secreta-123", hash, StringComparison.Ordinal);
        Assert.True(_sut.Verify(hash, "Secreta-123"));
        Assert.False(_sut.Verify(hash, "secreta-123"));
    }

    // Random salt: the same password never gives the same hash.
    [Fact]
    public void Hash_IsSaltedEachTime()
    {
        Assert.NotEqual(_sut.Hash("Secreta-123"), _sut.Hash("Secreta-123"));
    }
}
