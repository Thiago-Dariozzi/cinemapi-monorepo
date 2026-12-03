---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — BAS-05: validaciones en helpers/validations.js

## Qué se hizo

- [[BAS-05]]: `frontend/src/helpers/validations.js` con `validateRequired`, `validateMaxLength`, `validateEmail` y `validatePassword`, y sus tests (10).
- `authFields.js` y `userFields.jsx` dejan de tener su propio regex de email y su propia regla de contraseña.
- El mismo "obligatorio + largo máximo" que estaba copiado en `feeFields.jsx`, `genreFields.jsx`, `movieFields.js` y `screenFields.jsx` pasa a usar los helpers.
- Probado con Playwright contra la API: registro, alta de clientes y alta de géneros.

## Decisiones

- Ninguna nueva. Al unificar, el registro y el cambio de contraseña pasan a "entre 8 y 100 caracteres" (lo que ya valida el back) y el alta de usuarios usa los mismos mensajes de email que el registro. La mayúscula y la minúscula de [[0020-contrasena-segura-en-back-y-front]] quedan para [[AUT-05]].

## Notas afectadas

- [[BAS-05]], [[testing-frontend]]

## Pendientes

- [[AUT-05]] suma la regla de mayúscula y minúscula a `validatePassword` (back y front).
- [[PAG-07]] y [[BAS-04]] se mergearon durante la sesión: se mergeó `dev` en la rama de BAS-05 (conflicto solo en la cuenta de tests de [[testing-frontend]]) y pasan a `hecha` acá.
