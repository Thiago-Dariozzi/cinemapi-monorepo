---
id: PAG-04
titulo: "Mis entradas según la cátedra"
epica: PAG
tipo: refactor
estado: en revision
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

- [x] Cancelar con `ConfirmModal` y toast. La auditoría del 2026-12-03 encontró que `PurchaseCard` usaba `window.confirm`, en contra de [[0015-front-notificaciones-toastify-y-confirm-modal]]. Ahora usa `ConfirmModal` ("¿Desea cancelar la compra?" con "Volver" / "Sí, deseo cancelarla"): el éxito lo avisa `usePurchaseList` y el error sale en un toast.
- [x] `PurchaseCard` con `Card` y `Badge` para el estado. Además, íconos de `react-bootstrap-icons` en lugar de emojis, también en el título de Mis entradas.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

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

### Notas leídas

- `brain/08-backlog/tareas/PAG-04.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/03-decisiones/0015-front-notificaciones-toastify-y-confirm-modal.md`
- `brain/05-catedra/catedra-frontend.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint`, `npm run build` y `npm run test` en verde: 103 tests, 6 nuevos en `PurchaseCard.test.jsx`.
- En el navegador (Playwright) contra la API local, como `cliente@cinemapi.com` en `/panel/mis-entradas`:
  - las tarjetas tienen `Badge` verde "Confirmada" o gris "Cancelada" e íconos;
  - "Cancelar compra" abre el modal, y "Volver" lo cierra sin cancelar (siguen los 3 botones);
  - "Sí, deseo cancelarla" cancela, muestra el toast "Compra cancelada. Las butacas quedaron libres." y la tarjeta pasa a "Cancelada";
  - nunca apareció un `window.confirm`;
  - se canceló una compra de los datos demo locales.
- Como `admin@cinemapi.com` en `/admin/ventas` se ven las 62 tarjetas con el cliente y sin errores en la consola.
- No verificado: el modal se ve en claro sobre el fondo oscuro, igual que el de borrar en las demás pantallas. Se arregla con el tema oscuro global de [[GEN-06]].
- La dependencia [[GEN-04]] (estados de carga, vacío y error) no está hecha. Thiago decidió hacer PAG-04 igual. Cuando exista GEN-04, Mis entradas pasa a usar sus estados.

### Revisión rápida

Para probar:

1. Ingresar como `cliente@cinemapi.com` e ir a "Mis entradas": las tarjetas tienen el estado en un `Badge` y sin emojis.
2. "Cancelar compra" → "Volver": no pasa nada.
3. "Cancelar compra" → "Sí, deseo cancelarla": aparece el toast de éxito y la tarjeta pasa a "Cancelada".

Para mirar:

- `frontend/src/components/Purchases/PurchaseCard.jsx`: `ConfirmModal` en lugar de `window.confirm`, y `Card` con `Badge`.

## Notas

- PR: [#30](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/30)
