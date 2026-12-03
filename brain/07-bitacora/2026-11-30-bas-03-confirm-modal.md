---
tipo: sesion
actualizado: 2026-11-30
---

# 2026-11-30 — BAS-03: ConfirmModal

## Qué se hizo

- [[FND-04]] pasa a `estado: hecha`: el PR #5 ya está mergeado en `dev`.
- [[BAS-03]]: `ConfirmModal` con el `Modal` de react-bootstrap en `components/ui/confirmModal/`, con sus tests. Todavía no se usa en ninguna pantalla.

## Decisiones

- Ninguna nueva. Los textos salen de [[0015-front-notificaciones-toastify-y-confirm-modal]].

## Notas afectadas

- [[BAS-03]], [[FND-04]], [[frontend]] (fila de `window.confirm` en "Hoy → Objetivo", ahora apunta a las tareas que reemplazan cada uso).

## Pendientes

- Reemplazar los 4 `window.confirm` por `ConfirmModal`: [[GEN-03]] (`EntityCard`), [[ENT-06]] (`MovieFunctionsPanel`), [[PAG-04]] (`PurchaseCard`) y `MovieCard`, que se migra en [[ENT-05]].
