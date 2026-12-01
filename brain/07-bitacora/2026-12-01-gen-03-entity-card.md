---
tipo: sesion
actualizado: 2026-12-01
---

# 2026-12-01 — GEN-03: EntityCard con react-bootstrap y ConfirmModal

## Qué se hizo

- Primera tarea tomada con `/tarea` ([[FND-10]]): el contexto entró completo y las dependencias se verificaron solas. FND-10 pasa a `hecha` (PR #10 mergeado).
- [[GEN-03]]: `EntityCard` pasa a `components/ui/entityCard/` con `Card`, `Form onSubmit` y `Button`. Borrar, dar de baja y reactivar pasan por `ConfirmModal`; ya no hay `window.confirm` en los genéricos. `firstInvalidField` se movió a los helpers de `FieldInput`, porque lo usan el form y la card.
- Probado contra el back real en la nube (Géneros y Clientes).

## Decisiones

- Ninguna nueva. Los textos del modal salen de [[0015-front-notificaciones-toastify-y-confirm-modal]]; para usuarios, "¿Desea darlo de baja?" y "¿Desea reactivarlo?".

## Notas afectadas

- [[GEN-03]], [[FND-10]], [[frontend]] (fila de `window.confirm`), [[testing-frontend]] (65 tests).

## Pendientes

- Tarea `fix` para `EntityForm`: si el campo con foco queda inválido al tocar el botón de enviar, el error corre el botón y el clic se pierde (ver "Notas" de [[GEN-03]]).
- Los estados ("Activo", "Vigente") a `Badge`, en [[ENT-01]] a [[ENT-04]].
