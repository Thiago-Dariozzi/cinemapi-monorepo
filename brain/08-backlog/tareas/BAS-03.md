---
id: BAS-03
titulo: "ConfirmModal con el Modal de react-bootstrap"
epica: BAS
tipo: feature
estado: en revision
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

- [x] Props: `show`, `title`, `message`, `confirmLabel` (por defecto "Sí, deseo eliminarlo"), `cancelLabel` ("Cancelar"), `onConfirm`, `onCancel` y `isProcessing`.
- [x] Test: confirmar llama a `onConfirm`, cancelar llama a `onCancel`.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/ui/confirmModal/ConfirmModal.jsx`
- `frontend/src/components/ui/confirmModal/ConfirmModal.test.jsx`

## Reglas

- [[catedra-frontend]] §11
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[BAS-01]]

## Cómo revisar

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde (36 tests, 7 nuevos en `ConfirmModal.test.jsx`).
- En el navegador, con una página temporal que monta el modal (no se commiteó): se ve "¿Desea eliminarlo?" con "Cancelar" / "Sí, deseo eliminarlo"; cancelar y confirmar llaman a su callback; con `isProcessing` los botones se deshabilitan, aparece el spinner y Escape no lo cierra. Sin errores en consola.
- **No verificado:** no hay ninguna ruta que lo use todavía; los reemplazos de `window.confirm` son de [[GEN-03]], [[ENT-05]], [[ENT-06]] y [[PAG-04]].

**Revisión rápida**

No hace falta levantar nada: el componente no está en ninguna pantalla todavía.

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Checks del PR | Mirar el job Frontend | ✓ verde |

Mirar en el código:

- `frontend/src/components/ui/confirmModal/ConfirmModal.jsx`: textos por defecto de la cátedra y que `isProcessing` bloquee los botones y el cierre.
- `frontend/src/components/ui/confirmModal/ConfirmModal.test.jsx`: confirmar llama a `onConfirm` y cancelar a `onCancel`.

## Notas

- Usos de `window.confirm` a reemplazar: `common/EntityCard.jsx:72`, `Movies/MovieCard.jsx:76`, `Purchases/PurchaseCard.jsx:14`, `Showtimes/MovieFunctionsPanel.jsx:253`.
- `title` tiene por defecto "¿Desea eliminarlo?" ([[0015-front-notificaciones-toastify-y-confirm-modal]]); `message` es opcional (si no viene, no hay `Modal.Body`).
- Mientras `isProcessing` es `true`, el modal no se cierra con Escape, el fondo ni la cruz, para que no se pierda el resultado del pedido.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/6
