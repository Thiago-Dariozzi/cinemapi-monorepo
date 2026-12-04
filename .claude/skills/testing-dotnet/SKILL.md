---
name: testing-dotnet
description: Cómo escribir y organizar tests en CinemAPI (xUnit, servicios con fakes, controllers, tests de arquitectura). Usar al crear o modificar tests, al corregir un bug, o cuando un cambio de comportamiento necesita cobertura.
---

# Tests del backend

## Proyecto

- Un proyecto `CinemAPI.Tests` (xUnit) agregado a `CinemAPI.slnx`, referenciando `Domain`, `Application`, `Infrastructure` y `WebApi`.
- Carpetas espejo: `CinemAPI.Tests/Application/Services/ShowtimeServiceTests.cs`, `CinemAPI.Tests/Architecture/LayerDependencyTests.cs`.
- El `.editorconfig` tiene una sección `[CinemAPI.Tests/**.cs]` que permite los guiones bajos del nombre (`CA1707`) y no exige sufijo `Async` en los métodos de test.
- Paquetes mínimos: `xunit`, `xunit.runner.visualstudio`, `Microsoft.NET.Test.Sdk`, `coverlet.collector`. Para dobles: `NSubstitute` (preguntar antes de agregarlo; alternativa sin paquetes: fakes escritos a mano). Aserciones con `Assert` de xUnit (sin librerías de aserciones con licencia comercial).

## Qué testear primero (prioridad)

1. **Reglas de negocio de los servicios:** solapamiento de funciones (`ShowtimeService`), normalización y duplicados de géneros, no borrar género con películas, soft delete.
2. **Bugs corregidos:** cada bug arreglado lleva un test que fallaba antes.
3. **Tests de arquitectura:** la regla de dependencias entre capas.
4. Mapeos entidad ↔ DTO (que nunca salga `Password`).

## Convenciones

- Nombre: `Metodo_Escenario_ResultadoEsperado` → `CreateAsync_WhenShowtimeOverlapsExisting_ReturnsConflict`. Siempre tres partes: si hay un "pero", va dentro del resultado (`Delete_WithSoldTickets_FailsConflictButCancelledOnesDoNotCount`). Solo los de integración que prueban varias clases anteponen la clase (`UserRepository_EmailExists_CountsDeletedUsersAndCanExcludeOne`).
- Al objeto bajo prueba se lo llama `_sut` (campo de la clase). En integración, que lo arma en cada test con su contexto, es una variable local.
- Cada clase lleva su categoría: `[Trait("Category", "Unit" | "Integration" | "E2E")]`, según lo que usa (ver abajo).
- Estructura Arrange / Act / Assert, un comportamiento por test.
- `[Theory]` + `[InlineData]` para casos de borde (tocarse justo en el borde NO es solapamiento).
- Fechas fijas con `FakeTimeProvider` (`Microsoft.Extensions.TimeProvider.Testing`) o `DateTime` literales; nunca `DateTime.Now`.

```csharp
[Trait("Category", "Unit")]
public sealed class ShowtimeServiceTests
{
    private readonly IShowtimeRepository _showtimes = Substitute.For<IShowtimeRepository>();
    private readonly IMovieRepository _movies = Substitute.For<IMovieRepository>();
    private readonly IUnitOfWork _unitOfWork = Substitute.For<IUnitOfWork>();
    private readonly ShowtimeService _sut;

    public ShowtimeServiceTests() => _sut = new ShowtimeService(_showtimes, _movies, _unitOfWork);

    [Theory]
    [InlineData("2026-11-01T18:00", true)]   // termina 20:15 (120 + 15 min) → pisa la de las 20:00
    [InlineData("2026-11-01T22:15", false)]  // empieza justo cuando termina la otra → no choca
    public async Task CreateAsync_DetectsOverlapCorrectly(string start, bool shouldConflict)
    {
        // Arrange: existing showtime at 20:00; both movies last 120 min
        ...
        // Act
        var result = await _sut.CreateAsync(request, CancellationToken.None);
        // Assert: ResultAssert checks the status and returns the message (ADR-0029, no custom exceptions)
        if (shouldConflict)
        {
            ResultAssert.Fails(result, 409);
        }
        else
        {
            ResultAssert.Succeeds(result);
        }
    }
}
```

## Tests de arquitectura (sin paquetes extra)

```csharp
[Trait("Category", "Unit")]
public sealed class LayerDependencyTests
{
    private static IEnumerable<string?> ReferencesOf(Type typeInAssembly) =>
        typeInAssembly.Assembly.GetReferencedAssemblies().Select(a => a.Name);

    [Fact]
    public void DomainAssembly_References_ExcludeOtherLayersAndFrameworks()
    {
        var refs = ReferencesOf(typeof(Domain.Entities.Movie));
        Assert.DoesNotContain(refs, n => n is "Application" or "Infrastructure" or "WebApi"
            || n!.StartsWith("Microsoft.EntityFrameworkCore") || n.StartsWith("Microsoft.AspNetCore"));
    }

    [Fact]
    public void ApplicationAssembly_References_ExcludeInfrastructureWebApiAndFrameworks()
    {
        var refs = ReferencesOf(typeof(Application.Services.ShowtimeService));
        Assert.DoesNotContain(refs, n => n is "Infrastructure" or "WebApi"
            || n!.StartsWith("Microsoft.EntityFrameworkCore") || n.StartsWith("Microsoft.AspNetCore"));
    }

    [Fact]
    public void ControllerConstructors_Parameters_ExcludeRepositoriesAndDbContext()
    {
        var controllerTypes = typeof(WebApi.Controllers.MovieController).Assembly.GetTypes()
            .Where(t => t.Name.EndsWith("Controller"));
        foreach (var type in controllerTypes)
        {
            var ctorParams = type.GetConstructors().SelectMany(c => c.GetParameters()).Select(p => p.ParameterType);
            Assert.DoesNotContain(ctorParams, p => p.Name.EndsWith("Repository") || typeof(Microsoft.EntityFrameworkCore.DbContext).IsAssignableFrom(p));
        }
    }
}
```

`GetReferencedAssemblies` solo lista los ensamblados realmente usados en el código compilado, así que estos tests detectan una violación real, no una referencia olvidada en el `.csproj`.

## Integración (opcional)

- Para endpoints completos: `WebApplicationFactory<Program>` (agregar `public partial class Program;` al final de `Program.cs`).
- Base de datos real para integración: Testcontainers con SQL Server si hay Docker disponible. No usar el proveedor InMemory de EF para validar consultas (no respeta collation, índices filtrados ni SQL real).

## Categorías y cobertura (cátedra §10)

| Categoría | Cuándo |
|---|---|
| `Unit` | No usa nada de afuera: fakes en memoria, reflexión, un `HttpMessageHandler` falso. Corre sin base |
| `Integration` | Usa SQL Server (LocalDB) con las migraciones (`SqlServerDatabaseFixture`) |
| `E2E` | Levanta la API con `WebApplicationFactory` (`ApiFixture`) |

La categoría sale de lo que el test usa, no de la carpeta: `TmdbHandlerTests` está en `Infrastructure/` y es `Unit`.

Desde `backend/`:

```bash
dotnet test CinemAPI.slnx --filter Category=Unit
dotnet tool restore
dotnet test CinemAPI.slnx --collect:"XPlat Code Coverage"
dotnet reportgenerator -reports:"**/TestResults/**/coverage.cobertura.xml" -targetdir:CoverageReport
```

El primero corre solo los unitarios (sirve donde no hay LocalDB). Los otros miden la cobertura: `reportgenerator` es herramienta local del manifiesto `backend/.config/dotnet-tools.json`, no global, y el reporte queda en `CoverageReport/index.html` (ignorado por git). Detalle en `brain/04-arquitectura/testing-backend.md`.

## Regla

`dotnet test CinemAPI.slnx` en verde es parte de la Definition of Done. Nunca borrar ni marcar `Skip` un test que falla para "pasar": arreglar el código o avisar.
