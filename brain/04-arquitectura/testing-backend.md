---
tipo: arquitectura
descripcion: Cómo se testea backend/ (xUnit, fakes en memoria, LocalDB, WebApplicationFactory).
actualizado: 2026-12-04
---

# Testing del backend

Proyecto: `backend/CinemAPI.Tests/`, organizado en carpetas espejo de las capas (`Application/`, `Infrastructure/`, `WebApi/`, `Architecture/`). El detalle de cómo escribir cada tipo de test está en la skill `testing-dotnet`.

| Tipo | Dónde | Cómo |
|---|---|---|
| Servicios | `Application/Services/*Tests.cs` | Fakes en memoria de `Fakes/` (sin librerías de mocking), reloj fijo `FixedTimeProvider` |
| API externa (TMDB) | `Infrastructure/TmdbHandlerTests.cs` | El handler registrado como en producción (cliente con nombre y Polly), con un `HttpMessageHandler` falso: mapeo del JSON, reintentos y circuit breaker. Ningún test llama a TMDB; `ApiFixture` usa `FakeExternalMovieHandler` |
| Integración de repositorios | `Infrastructure/*IntegrationTests.cs` | Contra **SQL Server LocalDB** real, con una base temporal que aplica las migraciones (`SqlServerDatabaseFixture`). **Nunca** el proveedor InMemory |
| API | `WebApi/*Tests.cs` | `WebApplicationFactory` en el ambiente `Testing`. `AuthorizationTests` tiene la matriz 401/403/200 de cada endpoint |
| Arquitectura | `Architecture/` | `LayerDependencyTests` (regla de dependencias) y `ContractTests` (los requests no tienen `Id` ni `IsActive`) |
| Configuración | `WebApi/AppSettingsTests.cs` | Falla si aparece un secreto en `appsettings*.json` |

## Categorías

Cada clase de test lleva `[Trait("Category", "...")]`, como la cátedra (§10) ([[BCK-04]]). La categoría sale de lo que el test usa, no de la carpeta:

| Categoría | Qué usa | Clases |
|---|---|---|
| `Unit` | Nada de afuera: fakes en memoria, reflexión o un `HttpMessageHandler` falso | Todo `Application/` y `Architecture/`, más `PasswordHasherAdapterTests`, `TmdbHandlerTests` y `AppSettingsTests` |
| `Integration` | SQL Server (LocalDB) con las migraciones | `MigrationTests` y los `*IntegrationTests` de `Infrastructure/` |
| `E2E` | La API entera con `WebApplicationFactory` y la base | `AuthorizationTests`, `HealthApiTests`, `MovieApiTests`, `PasswordValidationApiTests` y `PurchaseApiTests` |

Desde `backend/`:

```bash
dotnet test CinemAPI.slnx --filter Category=Unit
```

corre solo los unitarios, que no necesitan base. Sirve donde no hay LocalDB (Linux, una sesión en la nube) y para tener respuesta rápida mientras se trabaja. Con `Category=Integration` o `Category=E2E` se corre cada grupo, y sin filtro, todos.

## Cobertura

`coverlet.collector` ya está en `CinemAPI.Tests.csproj`, y `reportgenerator` es una herramienta local del manifiesto `backend/.config/dotnet-tools.json` ([[BCK-02]]), así que no se instala global. Desde `backend/`:

```bash
dotnet tool restore
dotnet test CinemAPI.slnx --collect:"XPlat Code Coverage"
dotnet reportgenerator -reports:"**/TestResults/**/coverage.cobertura.xml" -targetdir:CoverageReport
```

El reporte queda en `backend/CoverageReport/index.html`. `TestResults/` y `CoverageReport/` están en el `.gitignore`. Antes de volver a medir conviene borrar `CinemAPI.Tests/TestResults/`, porque si no, el reporte suma las corridas viejas. Con `-reporttypes:"Html;TextSummary"` también escribe `Summary.txt`, para ver el total sin abrir el navegador.

## Nombres

- `Metodo_Escenario_ResultadoEsperado` ([[dotnet-oficial]]): `Delete_WithSoldTickets_FailsConflictButCancelledOnesDoNotCount`. Si el test cubre un caso con una excepción ("pero las canceladas no cuentan"), va todo en el resultado, sin otro guion bajo.
- En `RepositoryIntegrationTests` y `PurchaseIntegrationTests`, que prueban varias clases contra la base, se antepone la clase: `UserRepository_EmailExists_CountsDeletedUsersAndCanExcludeOne`.
- El objeto bajo prueba es `_sut` cuando es un campo de la clase. En los de integración, que lo arman en cada test con su propio contexto, es una variable local.

## Reglas

- Todo cambio de comportamiento lleva su test, y todo bug corregido lleva un test que lo reproduce.
- Todo endpoint nuevo suma sus casos de 401, 403 y permitido en `AuthorizationTests`.
- Los tests de cada servicio nuevo van en la misma tarea que el servicio.
- La hora sale siempre de `TimeProvider` y los bordes ("2 horas antes", "ya empezó") se prueban con `FixedTimeProvider`.

## CI

`.github/workflows/backend.yml` corre build, **todos** los tests (incluida la integración con LocalDB) y `dotnet format` en `windows-latest`, en cada PR que toca `backend/` ([[FND-04]]). En Linux (por ejemplo, una sesión de IA en la nube) no hay LocalDB: ahí se corren los unitarios con `--filter Category=Unit`.
