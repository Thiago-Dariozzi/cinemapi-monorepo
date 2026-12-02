---
id: FIN-02
titulo: "Back: errores con lo que trae ASP.NET Core"
epica: FIN
tipo: refactor
estado: pendiente
depende_de: [FIN-01]
orden: 64
archivos: ["backend/Domain/Exceptions/", "backend/WebApi/ErrorHandling/GlobalExceptionHandler.cs", "backend/Application/Services/", "backend/WebApi/Controllers/", "backend/CinemAPI.Tests/"]
actualizado: 2026-12-02
---

# FIN-02 — Back: errores con lo que trae ASP.NET Core

Épica: [[FIN]]

## Descripción

Devolución de los profesores (2026-12-01, a Juan y a Thiago): "todos los manejadores de errores personalizados que ya vienen, por ejemplo 404, los estamos creando". Hoy hay 15 excepciones propias y un `GlobalExceptionHandler` que las traduce a 404, 409, 401, 403 y 400 ([[0008-errores-como-problemdetails]]). Thiago confirmó (2026-12-02) hacerlo como la cátedra (§5): los servicios devuelven el resultado y el controller responde con `NotFound()`, `Conflict()`, `Problem(detail: ..., statusCode: ...)`.

## Criterios de aceptación

- [ ] ADR nuevo que reemplaza el [[0008-errores-como-problemdetails]], en el mismo PR.
- [ ] Sin las excepciones propias de `Domain/Exceptions` ni `GlobalExceptionHandler`. Lo que no existe → `NotFound()`; reglas de negocio y conflictos → `Problem(detail: "mensaje", statusCode: ...)` desde el controller.
- [ ] El JSON de error sigue siendo ProblemDetails con el mensaje en `detail`: el front no cambia ([[contrato-api]]).
- [ ] `AuthorizationTests` y los tests de servicios adaptados (sin `Assert.Throws` de excepciones propias).
- [ ] Probado contra la API en la nube: un 404, un 409 (butaca tomada) y un 400 (regla de negocio) muestran su mensaje en el front.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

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

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Toca los 9 servicios y los 9 controllers: es la tarea más grande de la épica.
- PR:
