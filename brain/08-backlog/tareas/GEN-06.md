---
id: GEN-06
titulo: "Tema oscuro de Bootstrap en toda la app"
epica: GEN
tipo: refactor
estado: pendiente
depende_de: [GEN-01]
orden: 60
archivos: ["frontend/index.html", "frontend/src/components/ui/"]
actualizado: 2026-12-01
---

# GEN-06 — Tema oscuro de Bootstrap en toda la app

Épica: [[GEN]]

## Descripción

Según [[0027-front-tema-oscuro-fijo-con-bootstrap]], el modo oscuro de Bootstrap va una sola vez en `<html data-bs-theme="dark">` y se saca de cada componente. Así también el `ConfirmModal`, que hoy se ve claro, queda oscuro.

## Criterios de aceptación

- [ ] `frontend/index.html` con `data-bs-theme="dark"` en `<html>`.
- [ ] Ningún componente repite `data-bs-theme` (`FieldInput`, `EntityForm`, `EntityCard`).
- [ ] Revisado en el navegador: formularios, cards y `ConfirmModal` oscuros, y las pantallas sin migrar siguen legibles.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/index.html`
- `frontend/src/components/ui/`

## Reglas

- [[0027-front-tema-oscuro-fijo-con-bootstrap]]
- [[catedra-frontend]] §2

## Depende de

- [[GEN-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
