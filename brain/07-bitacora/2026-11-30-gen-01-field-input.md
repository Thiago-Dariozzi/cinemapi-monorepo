---
tipo: sesion
actualizado: 2026-11-30
---

# 2026-11-30 — GEN-01: FieldInput con react-bootstrap

## Qué se hizo

- [[BAS-03]] y [[FND-09]] pasan a `estado: hecha`: los PRs #6 y #7 ya están mergeados en `dev`.
- [[GEN-01]]: `FieldInput` y `FieldBody` se unen en `components/ui/fieldInput/FieldInput.jsx`, con `Form.Group controlId`, `Form.Label`, `Form.Control` / `Form.Select` / `Form.Check`, `isInvalid` y `Form.Control.Feedback`. `fieldValidation.js` pasa a `fieldInput.helpers.js`. Se suman tests del componente y de los helpers.
- La skill `testing-react` apunta a la ruta nueva de los helpers.

## Decisiones

- Ninguna nueva. El tema oscuro de los campos se resuelve con `data-bs-theme="dark"` en cada campo; ponerlo en toda la app queda para AUT-06 (descartada, ADR-0027) (P-05).

## Notas afectadas

- [[GEN-01]], [[BAS-03]], [[FND-09]].

## Pendientes

- Probar los formularios de Películas y Cargos contra el back real (la sesión en la nube no tiene .NET).
- [[CIE-03]] borra las clases de `index.css` que dejaron de usarse.
