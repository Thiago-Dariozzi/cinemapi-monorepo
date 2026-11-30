---
id: BAS-03
titulo: "ConfirmModal con el Modal de react-bootstrap"
epica: BAS
tipo: feature
estado: pendiente
depende_de: [BAS-01]
orden: 9
archivos: ["frontend/src/components/ui/confirmModal/ConfirmModal.jsx", "frontend/src/components/ui/confirmModal/ConfirmModal.test.jsx"]
actualizado: 2026-11-30
---

# BAS-03 — ConfirmModal con el Modal de react-bootstrap

Épica: [[BAS]]

## Descripción

Reemplazar `window.confirm` por un modal ([[catedra-frontend]] §11). Esta tarea crea el componente; cada uso se cambia en su tarea (GEN-03, ENT-06, PAG-04).

## Criterios de aceptación

- [ ] Props: `show`, `title`, `message`, `confirmLabel` (por defecto "Sí, deseo eliminarlo"), `cancelLabel` ("Cancelar"), `onConfirm`, `onCancel` y `isProcessing`.
- [ ] Test: confirmar llama a `onConfirm`, cancelar llama a `onCancel`.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/ui/confirmModal/ConfirmModal.jsx`
- `frontend/src/components/ui/confirmModal/ConfirmModal.test.jsx`

## Reglas

- [[catedra-frontend]] §11
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[BAS-01]]

## Cómo revisar

(Se completa al abrir el PR: "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Usos de `window.confirm` a reemplazar: `common/EntityCard.jsx:72`, `Movies/MovieCard.jsx:76`, `Purchases/PurchaseCard.jsx:14`, `Showtimes/MovieFunctionsPanel.jsx:253`.
- PR:
