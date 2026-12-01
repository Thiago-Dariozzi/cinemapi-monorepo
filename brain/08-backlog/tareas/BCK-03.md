---
id: BCK-03
titulo: "Program.cs con #region y endpoint health"
epica: BCK
tipo: feature
estado: pendiente
depende_de: [BCK-01]
orden: 48
archivos: ["backend/WebApi/Program.cs", "backend/CinemAPI.Tests/WebApi/", "backend/WebApi/WebApi.http", "brain/04-arquitectura/contrato-api.md"]
actualizado: 2026-12-01
---

# BCK-03 — Program.cs con #region y endpoint health

Épica: [[BCK]]

## Descripción

La cátedra agrupa la configuración de `Program.cs` con `#region` (§4) y suma un endpoint `health` para el deploy (§5). Hoy `Program.cs` no tiene regiones y no hay endpoint de salud. Para el endpoint se usa `MapHealthChecks`, que trae ASP.NET Core ([[dotnet-oficial]], health checks).

## Criterios de aceptación

- [ ] `Program.cs` agrupado con `#region` (por ejemplo: servicios de las capas, seguridad, CORS y OpenAPI, pipeline). El registro de dependencias sigue en `AddApplication()` / `AddInfrastructure()` ([[backend]]).
- [ ] `GET /api/health` con `AddHealthChecks()` + `MapHealthChecks`, anónimo, responde 200. Sin paquetes NuGet nuevos (el chequeo de la base, si se quiere, es otro paquete y se pregunta antes).
- [ ] Test del endpoint y su caso anónimo en `AuthorizationTests`.
- [ ] El endpoint en `WebApi.http` y en [[contrato-api]].
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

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

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La cátedra muestra `GET api/Book/health` dentro de un controller; `MapHealthChecks` es la forma oficial y no necesita controller.
- PR:
