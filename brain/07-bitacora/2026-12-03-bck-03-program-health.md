---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — BCK-03: Program.cs con regiones y endpoint de salud

## Qué se hizo

- [[BCK-03]]: `Program.cs` agrupado con `#region` como la cátedra (§4): capas, OpenAPI, controllers y errores, CORS, health checks y pipeline.
- `GET /api/health` con `AddHealthChecks()` + `MapHealthChecks`, que trae ASP.NET Core: público y sin paquetes nuevos. Responde 200 `Healthy`. Es el que va a usar el deploy ([[BCK-13]]).
- Tests: `HealthApiTests` y el caso anónimo en `AuthorizationTests` (368 en total).
- Se mergearon #29 (auditoría), #30 ([[PAG-04]]), #31 ([[BCK-07]]), #32 ([[BCK-14]]) y #33 ([[BCK-02]]): sus notas pasan a `hecha` en esta rama.

## Decisiones

- Ninguna nueva. El chequeo de la base queda afuera: necesita otro paquete y se pregunta en [[BCK-13]] si hace falta.

## Notas afectadas

- [[BCK-03]], [[contrato-api]], [[backend]]

## Pendientes

- Sigue [[BCK-04]].
