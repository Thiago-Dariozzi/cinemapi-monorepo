---
id: PAG-01
titulo: "Cartelera según la cátedra"
epica: PAG
tipo: refactor
estado: pendiente
depende_de: [GEN-04, BAS-02]
orden: 29
archivos: ["frontend/src/pages/BillboardPage.jsx", "frontend/src/components/Billboard/BillboardFilters.jsx", "frontend/src/components/Billboard/PosterCard.jsx", "frontend/src/components/Billboard/MoviePoster.jsx"]
actualizado: 2026-11-30
---

# PAG-01 — Cartelera según la cátedra

Épica: [[PAG]]

## Descripción

`BillboardFilters` define `Chip` adentro del mismo archivo; `PosterCard` puede ser una `Card`.

## Criterios de aceptación

- [ ] Un componente por carpeta (`Chip` en la suya).
- [ ] `PosterCard` con `Card` de react-bootstrap.
- [ ] Se mantienen los filtros `?genero=&fecha=` en la URL.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/pages/BillboardPage.jsx`
- `frontend/src/components/Billboard/BillboardFilters.jsx`
- `frontend/src/components/Billboard/PosterCard.jsx`
- `frontend/src/components/Billboard/MoviePoster.jsx`

## Reglas

- [[catedra-frontend]] §3, §4

## Depende de

- [[GEN-04]]
- [[BAS-02]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
