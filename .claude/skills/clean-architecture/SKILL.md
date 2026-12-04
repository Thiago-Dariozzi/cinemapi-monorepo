---
name: clean-architecture
description: Reglas de Clean Architecture de CinemAPI (Domain, Application/Services, Infrastructure/Repositories, WebApi/Controllers). Usar al crear o mover clases, entidades, servicios, repositorios, DTOs, controllers, registrar dependencias o decidir en qué capa va algo.
---

# Clean Architecture en CinemAPI

## Qué va en cada capa

| Capa | Contiene | NO contiene |
|---|---|---|
| **Domain** | Entidades (`Movie`, `Showtime`, ...), interfaces de repositorio (`IShowtimeRepository`), reglas e invariantes de la entidad | EF Core, atributos `[Table]`/`[JsonProperty]`, DTOs, servicios, logging |
| **Application** | Servicios (`ShowtimeService`), `ServiceResult`, interfaces de servicio (`IShowtimeService`), DTOs de request/response, mapeos entidad↔DTO, `DependencyInjection.cs` con `AddApplication()` | `CinemAPIContext`, `HttpContext`, `IActionResult`, SQL |
| **Infrastructure** | `CinemAPIContext`, configuraciones `IEntityTypeConfiguration<T>`, repositorios, migraciones, `DbSeeder`, `Security/` (JWT, hash de contraseñas, usuario actual, políticas y `AddSecurity`, ADR-0030), `DependencyInjection.cs` con `AddInfrastructure(IConfiguration)` | Reglas de negocio (validar solapamientos, duplicados, etc.) |
| **WebApi** | Controllers, configuración de ProblemDetails, CORS y OpenAPI (`OpenApi/`), `Program.cs`. Sin carpeta `Security` | Lógica de negocio, acceso directo a repositorios o al contexto |

## Estructura objetivo

```
Domain/
  Entities/            Movie.cs, Showtime.cs, ...
  Interfaces/          IBaseRepository.cs, IShowtimeRepository.cs, ...
Application/
  DTOs/
    Showtimes/         CreateShowtimeRequest.cs, UpdateShowtimeRequest.cs, ShowtimeResponse.cs
  Interfaces/          IShowtimeService.cs, ...
  Mappings/            ShowtimeMappings.cs   (métodos de extensión ToResponse / ToEntity)
  Services/            ShowtimeService.cs, ServiceResult.cs, ServiceResultOfT.cs, ...
  DependencyInjection.cs
Infrastructure/
  Configurations/      ShowtimeConfiguration.cs, ...
  Repositories/
  Migrations/
  Data/DbSeeder.cs
  Security/            JwtTokenGenerator.cs, PasswordHasherAdapter.cs, HttpCurrentUser.cs, Policies.cs, ...
  CinemAPIContext.cs
  DependencyInjection.cs
WebApi/
  Controllers/
  OpenApi/             BearerSecurityTransformer.cs
  Program.cs
```

## DTOs y mapeo (sin AutoMapper)

```csharp
// Application/DTOs/Showtimes/CreateShowtimeRequest.cs
// Attributes on the parameter, NOT with "property:": MVC throws InvalidOperationException (500) if a
// positional record has validations on the property. ContractTests checks it.
public sealed record CreateShowtimeRequest(
    [Required(ErrorMessage = "La película es obligatoria.")] Guid? MovieId,   // Guid? + [Required]: con Guid a secas, [Required] no detecta el valor vacío
    [Required] Guid? ScreenId,
    [Required] DateTime? StartTime,
    [Range(0, 1_000_000)] decimal Price);

// Application/DTOs/Showtimes/ShowtimeResponse.cs
public sealed record ShowtimeResponse(Guid Id, Guid MovieId, Guid ScreenId, DateTime StartTime, decimal Price);

// Application/Mappings/ShowtimeMappings.cs
public static class ShowtimeMappings
{
    public static ShowtimeResponse ToResponse(this Showtime s) =>
        new(s.Id, s.MovieId, s.ScreenId, s.StartTime, s.Price);
}
```

- Request DTO = lo que el cliente puede mandar (sin `Id`, sin `IsActive`). Response DTO = lo que se expone (nunca `Password`).
- Mantener los mismos nombres de campo que hoy consume el front para no romper el contrato (JSON en camelCase por defecto).
- Validaciones de formato con DataAnnotations en el Request DTO: `[ApiController]` devuelve 400 automáticamente.

## Servicios (casos de uso)

```csharp
public interface IShowtimeService
{
    Task<IReadOnlyList<ShowtimeResponse>> GetAllAsync(CancellationToken ct);
    Task<ServiceResult<ShowtimeResponse>> GetByIdAsync(Guid id, CancellationToken ct);   // 404 si no existe
    Task<ServiceResult<ShowtimeResponse>> CreateAsync(CreateShowtimeRequest request, CancellationToken ct);
    Task<ServiceResult> UpdateAsync(Guid id, UpdateShowtimeRequest request, CancellationToken ct);
    Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct);
}
```

- El servicio recibe DTOs y devuelve DTOs; las entidades no salen de Application.
- Reglas de negocio (solapamiento de funciones, género duplicado, género con películas) viven en el servicio o en la entidad, nunca en el controller ni en el repositorio.
- Update: traer la entidad (trackeada), aplicar cambios, guardar. Nada de reemplazar la entidad entera con lo que manda el cliente.
- "No existe" → `ServiceResult.NotFound`; regla de negocio violada → `ServiceResult.Conflict` / `BadRequest` / `Forbidden` con el mensaje para el usuario.

## Controllers delgados

```csharp
[ApiController]
[Route("api/[controller]")]
public sealed class ShowtimeController : ControllerBase
{
    private readonly IShowtimeService _showtimeService;

    public ShowtimeController(IShowtimeService showtimeService)
    {
        _showtimeService = showtimeService;
    }

    [HttpPost]
    [ProducesResponseType<ShowtimeResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<ShowtimeResponse>> Create(CreateShowtimeRequest request, CancellationToken ct)
    {
        var result = await _showtimeService.CreateAsync(request, ct);
        return result.Value is { } created
            ? CreatedAtAction(nameof(GetById), new { id = created.Id }, created)
            : Problem(detail: result.Error, statusCode: result.Status);
    }
}
```

- Sin `try/catch`, sin `if` de negocio, sin chequeo previo de existencia (lo hace el servicio): solo `Ok` / `CreatedAtAction` / `NoContent` o `Problem(...)` según el resultado.
- Inyectar la **interfaz** del servicio, no la clase concreta.
- Tipar el retorno (`ActionResult<T>`) y documentar códigos con `ProducesResponseType`.

## Errores (ADR-0029)

El servicio devuelve un `ServiceResult` (o `ServiceResult<T>` con el valor) y el controller responde con lo que trae ASP.NET Core. No hay excepciones propias ni `IExceptionHandler` propio.

```csharp
// Application/Services/ShowtimeService.cs
var showtime = await showtimeRepository.GetByIdAsync(id, ct);
if (showtime is null)
{
    return ServiceResult.NotFound("la función", id);   // 404
}
// ServiceResult.Conflict("...") → 409, BadRequest / InvalidReference → 400, Forbidden → 403, Unauthorized → 401
return showtime.ToResponse();                          // éxito: conversión implícita a ServiceResult<T>
```

```csharp
// Program.cs: AddProblemDetails() + UseExceptionHandler() + UseStatusCodePages() for the unexpected 500,
// the 401/403 from [Authorize] and unknown routes. Everything comes out as ProblemDetails with the message in "detail".
```

Un índice único que rechaza el guardado no es una excepción para el servicio: `IUnitOfWork.TrySaveChangesAsync` devuelve `false` y el servicio responde 409.

## Composition root

```csharp
// Program.cs
builder.Services.AddApplication();
builder.Services.AddInfrastructure(builder.Configuration);
```

Cada proyecto registra lo suyo en su `DependencyInjection.cs`. `Program.cs` no conoce repositorios concretos.

## Violaciones típicas en este repo y su corrección

| Violación | Señal | Corrección |
|---|---|---|
| Entidad expuesta en la API | `[FromBody] Showtime`, `return Ok(showtime)` | Request/Response DTOs + mapeo en Application |
| Excepciones propias para errores de negocio | `throw new GenreConflictException(...)` + handler global | `ServiceResult.Conflict(...)` y `Problem(...)` en el controller |
| Controller valida existencia | `GetById` + `NotFound()` antes de `Update`/`Delete` | El servicio devuelve `ServiceResult.NotFound` |
| Controller depende de clase concreta | `ShowtimeService _showtimeService` | `IShowtimeService` registrado en `AddApplication()` |
| DI y configuración en `Program.cs` | `AddScoped<IUserRepository, UserRepository>()` en Program | `AddInfrastructure(configuration)` |
| Configuración EF en el contexto | `OnModelCreating` gigante | `IEntityTypeConfiguration<T>` + `ApplyConfigurationsFromAssembly` |
| Modelo anémico con reglas dispersas | `showtime.IsActive = false` desde servicio y repo | Método de entidad (`Deactivate()`) y un único lugar para la regla — cambio gradual, consultar antes de cerrar setters |
| Valores mágicos | `CLEANING_BUFFER_MINUTES` en el servicio | Constante PascalCase en el dominio (`Showtime.CleaningBufferMinutes`) o en opciones de configuración |

## Blindaje

El proyecto `CinemAPI.Tests` debe tener tests de arquitectura que verifiquen la regla de dependencias (ver skill `testing-dotnet`).
