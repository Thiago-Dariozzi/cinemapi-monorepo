---
id: GEN-04
titulo: "EntityGrid con Row/Col y estados de carga, vacío y error"
epica: GEN
tipo: refactor
estado: pendiente
depende_de: [BAS-01]
orden: 21
archivos: ["frontend/src/components/common/EntityGrid.jsx", "frontend/src/components/common/LoadState.jsx"]
actualizado: 2026-11-30
---

# GEN-04 — EntityGrid con Row/Col y estados de carga, vacío y error

Épica: [[GEN]]

## Descripción

`EntityGrid` con `Row` / `Col`. `LoadState.jsx` tiene 3 componentes en un archivo: se separa en uno por carpeta.

## Criterios de aceptación

- [ ] `components/ui/entityGrid/`, `ui/loadingState/` (con `Spinner`), `ui/errorState/` y `ui/emptyState/`.
- [ ] Todos los imports actualizados.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/EntityGrid.jsx`
- `frontend/src/components/common/LoadState.jsx`

## Reglas

- [[catedra-frontend]] §3, §4

## Depende de

- [[BAS-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
