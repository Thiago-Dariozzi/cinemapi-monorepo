---
id: PAG-02
titulo: "Ficha de película según la cátedra"
epica: PAG
tipo: refactor
estado: pendiente
depende_de: [PAG-01, AUT-04]
orden: 30
archivos: ["frontend/src/pages/MovieDetailPage.jsx", "frontend/src/components/Billboard/ShowtimeSchedule.jsx"]
actualizado: 2026-11-30
---

# PAG-02 — Ficha de película según la cátedra

Épica: [[PAG]]

## Descripción

`MovieDetailPage` define `MovieSchedule` en el mismo archivo.

## Criterios de aceptación

- [ ] `MovieSchedule` en su carpeta.
- [ ] "Comprar" sin sesión sigue yendo al login y volviendo.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/pages/MovieDetailPage.jsx`
- `frontend/src/components/Billboard/ShowtimeSchedule.jsx`

## Reglas

- [[catedra-frontend]] §3, §7

## Depende de

- [[PAG-01]]
- [[AUT-04]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
