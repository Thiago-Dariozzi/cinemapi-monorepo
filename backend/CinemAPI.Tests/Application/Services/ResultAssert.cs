using Application.Services;

namespace CinemAPI.Tests.Application.Services;

// Asserts that a use case failed with the given HTTP status and returns the message for the user.
internal static class ResultAssert
{
    public static string Fails(ServiceResult result, int status)
    {
        Assert.False(result.IsSuccess);
        Assert.Equal(status, result.Status);
        return Assert.IsType<string>(result.Error);
    }

    public static string Fails<T>(ServiceResult<T> result, int status)
    {
        Assert.False(result.IsSuccess);
        Assert.Equal(status, result.Status);
        return Assert.IsType<string>(result.Error);
    }

    public static void Succeeds(ServiceResult result) => Assert.True(result.IsSuccess, result.Error);

    public static T Succeeds<T>(ServiceResult<T> result)
    {
        Assert.True(result.IsSuccess, result.Error);
        return Assert.IsAssignableFrom<T>(result.Value);
    }
}
