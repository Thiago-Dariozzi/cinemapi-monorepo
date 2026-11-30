---
tipo: adr
id: "0015"
estado: aceptada
area: stack
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0015 — Front: react-toastify y ConfirmModal (sin window.confirm)

## Contexto

Hay fallos silenciosos y feedback incompleto (por ejemplo, Géneros no avisa nada al crear, editar o eliminar), y se usa `window.confirm` en 4 lugares. La cátedra pide toasts y un modal de confirmación ([[catedra-frontend]] §6 y §11).

## Decisión

Se usa `react-toastify` con un `ToastContainer` en la raíz y helpers `successToast` / `errorToast` en `components/ui/notifications.js`. Hay toast de éxito al crear, editar o eliminar y toast de error en toda falla. Antes de borrar o cancelar se muestra un `ConfirmModal` (Modal de react-bootstrap: "¿Desea eliminarlo?" con "Cancelar" / "Sí, deseo eliminarlo").

## Alternativas descartadas

- Seguir con `<p className="msg-*">`: no es lo que enseña la cátedra y es fácil olvidarlo.

## Consecuencias

Tareas [[BAS-02]], [[BAS-03]] y [[GEN-05]].
