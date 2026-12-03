---
id: BCK-03
titulo: "Program.cs con #region y endpoint health"
epica: BCK
tipo: feature
estado: en revision
depende_de: [BCK-01]
orden: 48
archivos: ["backend/WebApi/Program.cs", "backend/CinemAPI.Tests/WebApi/", "backend/WebApi/WebApi.http", "brain/04-arquitectura/contrato-api.md"]
actualizado: 2026-12-03
---

# BCK-03 — Program.cs con #region y endpoint health

Épica: [[BCK]]

## Descripción

La cátedra agrupa la configuración de `Program.cs` con `#region` (§4) y suma un endpoint `health` para el deploy (§5). Hoy `Program.cs` no tiene regiones y no hay endpoint de salud. Para el endpoint se usa `MapHealthChecks`, que trae ASP.NET Core ([[dotnet-oficial]], health checks).

## Criterios de aceptación

- [x] `Program.cs` agrupado con `#region` (por ejemplo: servicios de las capas, seguridad, CORS y OpenAPI, pipeline). El registro de dependencias sigue en `AddApplication()` / `AddInfrastructure()` ([[backend]]).
- [x] `GET /api/health` con `AddHealthChecks()` + `MapHealthChecks`, anónimo, responde 200. Sin paquetes NuGet nuevos (el chequeo de la base, si se quiere, es otro paquete y se pregunta antes).
- [x] Test del endpoint (`HealthApiTests`) y su caso anónimo en `AuthorizationTests`.
- [x] El endpoint en `WebApi.http` y en [[contrato-api]].
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/WebApi/Program.cs`
- `backend/CinemAPI.Tests/WebApi/`
- `backend/WebApi/WebApi.http`
- `brain/04-arquitectura/contrato-api.md`

## Reglas

- [[catedra-backend]] §4, §5
- [[dotnet-oficial]] (health checks)

## Depende de

- [[BCK-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/BCK-03.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/dotnet-oficial.md` (health checks)
- `brain/04-arquitectura/backend.md`
- `brain/04-arquitectura/contrato-api.md`
- `brain/05-catedra/catedra-backend.md` (§4 `#region` y §5 `health`)
- `brain/como-revisar.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/04-arquitectura/stack.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `dotnet build CinemAPI.slnx` sin warnings, `dotnet format CinemAPI.slnx --verify-no-changes` sin cambios y `dotnet test CinemAPI.slnx` 368/368: suma `HealthApiTests` y el caso anónimo de `/api/health` en `AuthorizationTests`. Los de integración corrieron contra un SQL Server local, sin commitear el cambio de conexión.
- Contra la API levantada con `dotnet run`:
  - `GET /api/health` sin token, con `Origin: http://localhost:5173` → 200, `text/plain`, cuerpo `Healthy` y `Access-Control-Allow-Origin`;
  - géneros → 200, `auth/me` sin token → 401 y `/openapi/v1.json` → 200: el resto del pipeline sigue igual con las regiones;
  - el endpoint de salud no aparece en OpenAPI, porque `MapHealthChecks` no es un controller.
- No verificado: el endpoint en Azure; se usa en [[BCK-13]].

### Revisión rápida

Para probar:

1. Con `dotnet run --project WebApi --launch-profile http`, abrir `http://localhost:5288/api/health` en el navegador: dice `Healthy`.
2. Ingresar desde el front y navegar la cartelera: todo funciona igual.

Para mirar:

1. `backend/WebApi/Program.cs`: las regiones y `MapHealthChecks("/api/health")`.
2. `backend/CinemAPI.Tests/WebApi/HealthApiTests.cs`.

## Notas

- La cátedra muestra `GET api/Book/health` dentro de un controller; `MapHealthChecks` es la forma oficial y no necesita controller.
- `MapHealthChecks` responde a cualquier verbo (un POST también da 200). No se restringe a GET: no hace daño y restringirlo sería código de más. Quedó anotado en [[contrato-api]].
- Sin chequeo de la base: necesita otro paquete (`Microsoft.Extensions.Diagnostics.HealthChecks.EntityFrameworkCore`) y el criterio dice preguntar antes. Si hace falta para el deploy, se decide en [[BCK-13]].
- Salió de la rama de [[BCK-14]] porque tocan `Program.cs` y `AuthorizationTests`. Con #31, #32 y #33 ya mergeados, se le mergeó `dev`.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/34
