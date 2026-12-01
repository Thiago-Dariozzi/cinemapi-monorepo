---
id: BAS-05
titulo: "helpers/validations.js"
epica: BAS
tipo: refactor
estado: pendiente
depende_de: [FND-03]
orden: 11
archivos: ["frontend/src/helpers/validations.js", "frontend/src/auth/authFields.js", "frontend/src/components/Users/userFields.jsx"]
actualizado: 2026-11-30
---

# BAS-05 — helpers/validations.js

Épica: [[BAS]]

## Descripción

Hoy el regex de email está duplicado y las reglas de contraseña están repetidas. La cátedra pone las validaciones generales en `helpers/validations.js` (§3) y las usa con `.test()` (§8).

## Criterios de aceptación

- [ ] `validateEmail`, `validateRequired`, `validateMaxLength` y `validatePassword` en `helpers/validations.js`, con tests.
- [ ] `authFields.js` y `userFields.jsx` los usan; no queda ningún regex duplicado.
- [ ] Sin cambios visibles (la regla nueva de contraseña es AUT-05).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/helpers/validations.js`
- `frontend/src/auth/authFields.js`
- `frontend/src/components/Users/userFields.jsx`

## Reglas

- [[catedra-frontend]] §3, §8

## Depende de

- [[FND-03]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
