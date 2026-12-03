---
tipo: sesion
actualizado: 2026-11-30
---

# 2026-11-30 — GEN-02: EntityForm con react-bootstrap

## Qué se hizo

- [[GEN-01]] pasa a `estado: hecha` (PR #8 mergeado).
- [[GEN-02]]: `EntityForm` se mueve a `components/ui/entityForm/` y se reescribe con `Card`, `Form onSubmit`, `Row`/`Col` y `Button type="submit"`. Las funciones puras van a `EntityForm.helpers.js`. Al enviar con errores, el foco va al primer campo inválido (`useRef` + `ref` como prop de `FieldInput`, React 19).
- `fieldInput.helpers.js` pasa a `FieldInput.helpers.js`, como nombra los helpers la cátedra (§3). La skill `testing-react` y la nota de [[GEN-01]] quedan con la ruta nueva.

## Decisiones

- Ninguna nueva. El botón de enviar ya no se deshabilita por errores, porque el criterio de [[GEN-02]] y la cátedra (§8) piden llevar el foco al campo con error al enviar.

## Notas afectadas

- [[GEN-01]], [[GEN-02]].

## Pendientes

- Probar Login, Registro y las altas contra el back real (la sesión en la nube no tiene .NET).
- [[GEN-03]] hace lo mismo con `EntityCard`: hoy su botón "Guardar" sigue deshabilitándose con errores.
