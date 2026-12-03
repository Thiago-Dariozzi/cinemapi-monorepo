---
id: ENT-02
titulo: "Salas según la cátedra"
epica: ENT
tipo: refactor
estado: pendiente
depende_de: [ENT-01]
orden: 24
archivos: ["frontend/src/components/Screens/*"]
actualizado: 2026-12-03
---

# ENT-02 — Salas según la cátedra

Épica: [[ENT]]

## Descripción

Igual que [[ENT-01]], para Salas.

## Criterios de aceptación

- [ ] Mismos criterios que ENT-01.
- [x] Toast de éxito también al eliminar (hoy no hay). Ya cumplido (auditoría 2026-12-03): "Sala eliminada" en `ScreenDashboard`.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Screens/*`

## Reglas

- [[ENT-01]]

## Depende de

- [[ENT-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
