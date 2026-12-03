---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — BCK-03: Program.cs con regiones y endpoint de salud

## Qué se hizo

- [[BCK-03]]: `Program.cs` agrupado con `#region` como la cátedra (§4): capas, OpenAPI, controllers y errores, CORS, health checks y pipeline.
- `GET /api/health` con `AddHealthChecks()` + `MapHealthChecks`, que trae ASP.NET Core: público y sin paquetes nuevos. Responde 200 `Healthy`. Es el que va a usar el deploy ([[BCK-13]]).
- Tests: `HealthApiTests` y el caso anónimo en `AuthorizationTests` (368 en total).
- [[BCK-02]] pasó a revisión (PR #33).

## Decisiones

- Ninguna nueva. El chequeo de la base queda afuera: necesita otro paquete y se pregunta en [[BCK-13]] si hace falta.

## Notas afectadas

- [[BCK-03]], [[contrato-api]], [[backend]]

## Pendientes

- Sale de la rama de [[BCK-14]]: el orden de merge es #31, #32 y después BCK-03.
- Sigue [[BCK-04]].
