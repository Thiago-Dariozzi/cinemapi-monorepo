---
id: BAS-02
titulo: "Toasts con react-toastify y notifications.js"
epica: BAS
tipo: feature
estado: pendiente
depende_de: [BAS-01]
orden: 8
archivos: ["frontend/src/main.jsx", "frontend/src/components/ui/notifications.js"]
actualizado: 2026-11-30
---

# BAS-02 — Toasts con react-toastify y notifications.js

Épica: [[BAS]]

## Descripción

Base para el feedback que pide la cátedra (§6). Esta tarea solo crea la infraestructura; los `<p className="msg-*">` se reemplazan en GEN-05 y en cada pantalla.

## Criterios de aceptación

- [ ] `react-toastify` instalado (previa confirmación) y `<ToastContainer />` en la raíz.
- [ ] `components/ui/notifications.js` exporta `successToast(msg)` y `errorToast(msg)` (y `infoToast` si hace falta).
- [ ] Un test que verifica que `errorToast` muestra el mensaje.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/main.jsx`
- `frontend/src/components/ui/notifications.js`

## Reglas

- [[catedra-frontend]] §2, §6
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[BAS-01]]

## Cómo revisar

(Se completa al abrir el PR: "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
