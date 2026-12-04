---
id: PAG-06
titulo: "Reportes según la cátedra"
epica: PAG
tipo: refactor
estado: pendiente
depende_de: [GEN-04]
orden: 34
archivos: ["frontend/src/pages/ReportsPage.jsx", "frontend/src/components/Reports/*"]
actualizado: 2026-12-04
---

# PAG-06 — Reportes según la cátedra

Épica: [[PAG]]

## Descripción

`ReportsPage` define `SalesSection` y `OccupancySection` en el mismo archivo.

## Criterios de aceptación

- [ ] Las secciones en sus carpetas.
- [ ] Formularios de rango con `Form` de react-bootstrap.
- [ ] El front solo muestra lo que suma el back.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/pages/ReportsPage.jsx`
- `frontend/src/components/Reports/*`

## Reglas

- [[catedra-frontend]] §3, §4
- [[reglas-de-catalogo]]

## Depende de

- [[GEN-04]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Los chips de rangos rápidos de `ReportRangeForm` pueden usar `billboard/filterChip/FilterChip` ([[PAG-01]]); son los últimos que usan `.chip-row` y `.filter-chip*` de `index.css`.
- PR:
