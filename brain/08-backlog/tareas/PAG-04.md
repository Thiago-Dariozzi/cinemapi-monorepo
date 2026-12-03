---
id: PAG-04
titulo: "Mis entradas según la cátedra"
epica: PAG
tipo: refactor
estado: pendiente
depende_de: [BAS-03, GEN-04]
orden: 32
archivos: ["frontend/src/pages/MyPurchases.jsx", "frontend/src/components/Purchases/PurchaseCard.jsx", "frontend/src/components/Purchases/PurchaseList.jsx", "frontend/src/components/Purchases/PurchaseTotals.jsx"]
actualizado: 2026-12-03
---

# PAG-04 — Mis entradas según la cátedra

Épica: [[PAG]]

## Descripción

`PurchaseCard` cancela con `window.confirm`.

## Criterios de aceptación

- [ ] Cancelar con `ConfirmModal` y toast. **Auditoría 2026-12-03: `PurchaseCard` todavía usa `window.confirm`, que prohíbe [[0015-front-notificaciones-toastify-y-confirm-modal]]. Es lo primero que conviene arreglar.**
- [ ] `PurchaseCard` con `Card` y `Badge` para el estado.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/pages/MyPurchases.jsx`
- `frontend/src/components/Purchases/PurchaseCard.jsx`
- `frontend/src/components/Purchases/PurchaseList.jsx`
- `frontend/src/components/Purchases/PurchaseTotals.jsx`

## Reglas

- [[catedra-frontend]] §6, §11

## Depende de

- [[BAS-03]]
- [[GEN-04]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
