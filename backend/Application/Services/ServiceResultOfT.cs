namespace Application.Services;

// Same as ServiceResult, carrying the value when the use case succeeds.
public sealed record ServiceResult<T>(T? Value, string? Error, int Status)
{
    public bool IsSuccess => Error is null;

    public static implicit operator ServiceResult<T>(T value) => new(value, null, 200);

    public static implicit operator ServiceResult<T>(ServiceResult failure) => new(default, failure.Error, failure.Status);
}
