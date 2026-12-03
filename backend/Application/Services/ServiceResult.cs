namespace Application.Services;

// Outcome of a use case. On failure it carries the message for the user and the HTTP status,
// and the controller answers with ASP.NET Core's own results (Ok, CreatedAtAction, NoContent or Problem).
public sealed record ServiceResult(string? Error, int Status)
{
    public bool IsSuccess => Error is null;

    public static ServiceResult Ok() => new(null, 200);

    public static ServiceResult NotFound(string entityName, object key) =>
        new($"No se encontró {entityName} con identificador '{key}'.", 404);

    public static ServiceResult InvalidReference(string entityName, Guid id) =>
        new($"No se encontró {entityName} con Id {id} (no existe o se dio de baja).", 400);

    public static ServiceResult BadRequest(string error) => new(error, 400);

    public static ServiceResult Unauthorized(string error) => new(error, 401);

    public static ServiceResult Forbidden(string error) => new(error, 403);

    public static ServiceResult Conflict(string error) => new(error, 409);

    // An external provider (TMDB) failed or didn't answer.
    public static ServiceResult Unavailable(string error) => new(error, 503);
}
