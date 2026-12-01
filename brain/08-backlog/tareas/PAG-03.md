---
id: PAG-03
titulo: "Compra según la cátedra"
epica: PAG
tipo: refactor
estado: pendiente
depende_de: [AUT-04, BAS-02]
orden: 31
archivos: ["frontend/src/pages/PurchasePage.jsx", "frontend/src/components/Purchases/SeatMap.jsx", "frontend/src/components/Purchases/PurchaseSummary.jsx", "frontend/src/hooks/useSeatSelection.js"]
actualizado: 2026-11-30
---

# PAG-03 — Compra según la cátedra

Épica: [[PAG]]

## Descripción

`PurchasePage` define `PurchaseView` en el mismo archivo; los errores se muestran con `<p>`.

## Criterios de aceptación

- [ ] `PurchaseView` en su carpeta; errores con toast (el 409 sigue recargando el mapa).
- [ ] Los tests de `SeatMap` y `PurchaseSummary` siguen pasando (se mudan con sus componentes).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/pages/PurchasePage.jsx`
- `frontend/src/components/Purchases/SeatMap.jsx`
- `frontend/src/components/Purchases/PurchaseSummary.jsx`
- `frontend/src/hooks/useSeatSelection.js`

## Reglas

- [[catedra-frontend]] §3, §6
- [[reglas-de-compra]]

## Depende de

- [[AUT-04]]
- [[BAS-02]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
