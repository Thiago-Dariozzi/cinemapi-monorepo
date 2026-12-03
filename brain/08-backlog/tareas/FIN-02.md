---
id: FIN-02
titulo: "Back: errores con lo que trae ASP.NET Core"
epica: FIN
tipo: refactor
estado: en revision
depende_de: [FIN-01]
orden: 64
archivos: ["backend/Domain/Exceptions/", "backend/WebApi/ErrorHandling/GlobalExceptionHandler.cs", "backend/Application/Services/", "backend/Application/Interfaces/", "backend/Infrastructure/CinemAPIContext.cs", "backend/WebApi/Controllers/", "backend/WebApi/Program.cs", "backend/CinemAPI.Tests/"]
actualizado: 2026-12-02
---

# FIN-02 — Back: errores con lo que trae ASP.NET Core

Épica: [[FIN]]

## Descripción

Devolución de los profesores (2026-12-01, a Juan y a Thiago): "todos los manejadores de errores personalizados que ya vienen, por ejemplo 404, los estamos creando". Hoy hay 15 excepciones propias y un `GlobalExceptionHandler` que las traduce a 404, 409, 401, 403 y 400 ([[0008-errores-como-problemdetails]]). Thiago confirmó (2026-12-02) hacerlo como la cátedra (§5): los servicios devuelven el resultado y el controller responde con `NotFound()`, `Conflict()`, `Problem(detail: ..., statusCode: ...)`.

## Criterios de aceptación

- [x] ADR nuevo que reemplaza el [[0008-errores-como-problemdetails]], en el mismo PR.
- [x] Sin las excepciones propias de `Domain/Exceptions` ni `GlobalExceptionHandler`. Lo que no existe → `NotFound()`; reglas de negocio y conflictos → `Problem(detail: "mensaje", statusCode: ...)` desde el controller.
- [x] El JSON de error sigue siendo ProblemDetails con el mensaje en `detail`: el front no cambia ([[contrato-api]]).
- [x] `AuthorizationTests` y los tests de servicios adaptados (sin `Assert.Throws` de excepciones propias).
- [x] Probado contra la API en la nube: un 404, un 409 (butaca tomada) y un 400 (regla de negocio) responden con su mensaje en `detail`; en el front se vieron el 401 del login y dos 409 de géneros.
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Domain/Exceptions/`
- `backend/WebApi/ErrorHandling/GlobalExceptionHandler.cs`
- `backend/Application/Services/`
- `backend/WebApi/Controllers/`
- `backend/CinemAPI.Tests/`

## Reglas

- [[catedra-backend]] §5, §6
- [[dotnet-oficial]] (errores de la API)

## Depende de

- [[FIN-01]]

## Cómo revisar

**Notas leídas:** [[FIN-02]], [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[0008-errores-como-problemdetails]], [[contrato-api]], [[catedra-backend]] §5 y §6, [[dotnet-oficial]], [[como-revisar]], [[backend]], [[testing-backend]], [[stack]], [[devolucion-profesores-2026-12-01]] y las del hook.

**Ya verificado**

- `dotnet build CinemAPI.slnx` y `dotnet format CinemAPI.slnx --verify-no-changes` en verde.
- `dotnet test CinemAPI.slnx`: 338 de 341 en verde contra SQL Server de Linux (en la nube no hay LocalDB, así que la cadena de conexión del fixture se cambió solo para esa corrida, sin commitearla). Los otros 3 son `MigrationTests`, que tienen su propia cadena de LocalDB: no se pudieron correr acá y los corre el CI en Windows. No tocan nada de esta tarea.
- Contra la API real: 404 (género y compra inexistentes), 409 (género duplicado, butaca vendida, compra ya cancelada), 400 (rango de fechas del reporte, fecha 31/12/9999, validación del modelo), 401 (login, sin token) y 403 (`[Authorize]` y regla del servicio). Todos salen como ProblemDetails con el mensaje en `detail`. Los éxitos (201 con `Location`, 200, 204) siguen igual.
- En el front, con Playwright: el login con contraseña incorrecta muestra "Email o contraseña incorrectos.". En Géneros, el alta de "animacion" muestra el 409 con el nombre y el Id del existente, y la baja de un género con películas muestra el 409 del servicio.
- **No verificado:** la carrera real de dos compras por la misma butaca en el front (sí está cubierta por `PurchaseIntegrationTests` contra SQL Server).

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos` | Agregar un género con el nombre de uno que ya existe (por ejemplo "accion") | Mensaje "Ya existe un género equivalente…", igual que antes |
| 2 | `/admin/generos` | Eliminar un género que tiene películas | Mensaje "No se puede eliminar el género…" |
| 3 | `/login` | Entrar con una contraseña incorrecta | "Email o contraseña incorrectos." |

Mirar en el código: `Application/Services/ServiceResult.cs` (todo el diseño), `Application/Services/GenreService.cs` (un servicio entero) y `WebApi/Controllers/GenreController.cs` (cómo responde el controller).

## Notas

- Toca los 9 servicios y los 9 controllers: es la tarea más grande de la épica.
- `ServiceResult` y `ServiceResult<T>` están en `Application/Services`. El controller responde `Problem(detail: result.Error, statusCode: result.Status)`, y `title` ahora es el de ASP.NET Core ("Conflict", "Not Found"), que el front no usa.
- `IUnitOfWork` cambió: `TrySaveChangesAsync` (devuelve `false` si un índice único rechaza el guardado) y `ExecuteInTransactionAsync` con `Func<CancellationToken, Task<bool>>` (hace commit solo si el trabajo devuelve `true`).
- Los comentarios de los servicios y controllers que se tocaron quedaron en inglés ([[0026-back-comentarios-puntuales-en-ingles]]).
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/15
