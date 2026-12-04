---
id: PAG-05
titulo: "Ventas según la cátedra"
epica: PAG
tipo: refactor
estado: pendiente
depende_de: [GEN-01, PAG-04]
orden: 33
archivos: ["frontend/src/pages/SalesPage.jsx", "frontend/src/components/purchases/salesFilters/SalesFilters.jsx"]
actualizado: 2026-12-04
---

# PAG-05 — Ventas según la cátedra

Épica: [[PAG]]

## Descripción

`SalesFilters` arma un formulario a mano y `SalesPage` usa `<main>` anidado.

## Criterios de aceptación

- [ ] Filtros con `Form` / `Row` / `Col` de react-bootstrap.
- [ ] `<section>` en lugar de `<main>`.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/pages/SalesPage.jsx`
- `frontend/src/components/purchases/salesFilters/SalesFilters.jsx` (lo mudó [[PAG-03]] sin cambios)

## Reglas

- [[catedra-frontend]] §4

## Depende de

- [[GEN-01]]
- [[PAG-04]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
