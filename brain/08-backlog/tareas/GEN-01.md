---
id: GEN-01
titulo: "FieldInput y FieldBody con Form de react-bootstrap"
epica: GEN
tipo: refactor
estado: pendiente
depende_de: [BAS-01]
orden: 18
archivos: ["frontend/src/components/common/FieldInput.jsx", "frontend/src/components/common/FieldBody.jsx", "frontend/src/components/common/fieldValidation.js"]
actualizado: 2026-11-30
---

# GEN-01 — FieldInput y FieldBody con Form de react-bootstrap

Épica: [[GEN]]

## Descripción

Los campos genéricos pasan a `Form.Group controlId` + `Form.Label` + `Form.Control` / `Form.Select` / `Form.Check`, con `isInvalid` y `Form.Control.Feedback` (el borde rojo de §8).

## Criterios de aceptación

- [ ] Se mueven a `components/ui/fieldInput/` (y `fieldBody/` si sigue existiendo).
- [ ] Errores con `isInvalid` + `Form.Control.Feedback`; sin clases `form-input--error`.
- [ ] El label sigue asociado (`getByLabelText` funciona en los tests).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/FieldInput.jsx`
- `frontend/src/components/common/FieldBody.jsx`
- `frontend/src/components/common/fieldValidation.js`

## Reglas

- [[catedra-frontend]] §4, §5, §8
- [[0016-front-ui-con-react-bootstrap]]

## Depende de

- [[BAS-01]]

## Cómo revisar

(Se completa al abrir el PR: "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
