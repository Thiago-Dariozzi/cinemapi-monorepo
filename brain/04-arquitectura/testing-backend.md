---
tipo: arquitectura
descripcion: Cómo se testea backend/ (xUnit, fakes en memoria, LocalDB, WebApplicationFactory).
actualizado: 2026-11-30
---

# Testing del backend

Proyecto: `backend/CinemAPI.Tests/`, organizado en carpetas espejo de las capas (`Application/`, `Infrastructure/`, `WebApi/`, `Architecture/`). El detalle de cómo escribir cada tipo de test está en la skill `testing-dotnet`.

| Tipo | Dónde | Cómo |
|---|---|---|
| Servicios (unitarios) | `Application/Services/*Tests.cs` | Fakes en memoria de `Fakes/` (sin librerías de mocking), reloj fijo `FixedTimeProvider` |
| API externa (TMDB) | `Infrastructure/TmdbHandlerTests.cs` | El handler registrado como en producción (cliente con nombre y Polly), con un `HttpMessageHandler` falso: mapeo del JSON, reintentos y circuit breaker. Ningún test llama a TMDB; `ApiFixture` usa `FakeExternalMovieHandler` |
| Integración de repositorios | `Infrastructure/*IntegrationTests.cs` | Contra **SQL Server LocalDB** real, con una base temporal que aplica las migraciones (`SqlServerDatabaseFixture`). **Nunca** el proveedor InMemory |
| API | `WebApi/*Tests.cs` | `WebApplicationFactory` en el ambiente `Testing`. `AuthorizationTests` tiene la matriz 401/403/200 de cada endpoint |
| Arquitectura | `Architecture/` | `LayerDependencyTests` (regla de dependencias) y `ContractTests` (los requests no tienen `Id` ni `IsActive`) |
| Configuración | `WebApi/AppSettingsTests.cs` | Falla si aparece un secreto en `appsettings*.json` |

## Reglas

- Todo cambio de comportamiento lleva su test, y todo bug corregido lleva un test que lo reproduce.
- Todo endpoint nuevo suma sus casos de 401, 403 y permitido en `AuthorizationTests`.
- Los tests de cada servicio nuevo van en la misma tarea que el servicio.
- La hora sale siempre de `TimeProvider` y los bordes ("2 horas antes", "ya empezó") se prueban con `FixedTimeProvider`.

## CI

`.github/workflows/backend.yml` corre build, **todos** los tests (incluida la integración con LocalDB) y `dotnet format` en `windows-latest`, en cada PR que toca `backend/` ([[FND-04]]). En Linux (por ejemplo, una sesión de IA en la nube) no hay LocalDB: ahí solo se pueden correr los tests que no usan la base.
