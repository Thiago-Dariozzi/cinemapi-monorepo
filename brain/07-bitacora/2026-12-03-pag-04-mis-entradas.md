---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — PAG-04: cancelar compras con ConfirmModal

## Qué se hizo

- [[PAG-04]]:
  - `PurchaseCard` ya no usa `window.confirm`: cancelar abre `ConfirmModal`, el éxito lo avisa `usePurchaseList` y el error sale en un toast.
  - La tarjeta pasa a `Card` de react-bootstrap con `Badge` para el estado, e íconos de `react-bootstrap-icons` en lugar de emojis.
  - El título de Mis entradas usa un ícono en lugar del emoji.
  - Se borró la clase `purchase-card--cancelled` de `index.css`: ahora se usa la utilidad `opacity-75` de Bootstrap.
- La dependencia [[GEN-04]] no estaba hecha. Thiago decidió hacer PAG-04 igual.
- Se sumaron a [[testing-frontend]] los tests de [[BCK-12]] que habían quedado afuera.

## Decisiones

- Ninguna nueva.

## Notas afectadas

- [[PAG-04]], [[frontend]], [[testing-frontend]]

## Pendientes

- Quedan dos `window.confirm`: en `MovieCard` ([[ENT-05]]) y en `MovieFunctionsPanel` ([[ENT-06]]).
- El `ConfirmModal` se ve claro hasta [[GEN-06]].
