---
tipo: sesion
actualizado: 2026-11-30
---

# 2026-11-30 — Monorepo, brain y backlog de corrección

## Qué se hizo

- Se revisó el front archivo por archivo contra los apuntes de la cátedra ([[catedra-frontend]]). Se encontraron 12 hallazgos graves (G1–G12, en `_fuentes/plan-v1-correccion-catedra.md`). Los principales: la sesión sin Context, la falta de toasts y los fallos silenciosos, un class component, `window.confirm`, el CSS propio en lugar de react-bootstrap y el login falso del mobile.
- Se armó el monorepo `Thiago-Dariozzi/cinemapi-monorepo` con el historial de `CinemAPI` y `CinemAPIFront` (incluido `CinemapiPhone`, que pasa a `mobile/`) ([[FND-01]]).
- Se cargó el vault `brain/` con el modelo de VeladaPass ([[FND-02]]) y se unificó el contexto para la IA ([[FND-03]]).
- `main` quedó con la estructura base y se creó `dev` para el trabajo diario ([[0004-ramas-main-y-dev]]).

## Decisiones

- ADR 0001–0004 (proceso), 0005–0012 (lo que ya estaba vigente, registrado como ADR) y 0013–0021 (corrección según la cátedra). Ver [[indice-decisiones]].

## Notas afectadas

- Todo el vault (creado en esta sesión).

## Pendientes

- `dotnet build` / `dotnet test` del back desde `backend/` en una máquina con .NET 10 ([[FND-01]]).
- Juan tiene una exposición con los repos viejos: no se tocan hasta después ([[FND-05]], P-09).
- Preguntas abiertas P-01 a P-09 ([[preguntas-abiertas]]).
