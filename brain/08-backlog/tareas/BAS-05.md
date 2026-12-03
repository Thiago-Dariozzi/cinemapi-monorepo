---
id: BAS-05
titulo: "helpers/validations.js"
epica: BAS
tipo: refactor
estado: en revision
depende_de: [FND-03]
orden: 11
archivos: ["frontend/src/helpers/validations.js", "frontend/src/auth/authFields.js", "frontend/src/components/Users/userFields.jsx", "frontend/src/components/Fees/feeFields.jsx", "frontend/src/components/Genres/genreFields.jsx", "frontend/src/components/Movies/movieFields.js", "frontend/src/components/Screens/screenFields.jsx"]
actualizado: 2026-12-03
---

# BAS-05 — helpers/validations.js

Épica: [[BAS]]

## Descripción

Hoy el regex de email está duplicado y las reglas de contraseña están repetidas. La cátedra pone las validaciones generales en `helpers/validations.js` (§3) y las usa con `.test()` (§8).

## Criterios de aceptación

- [x] `validateEmail`, `validateRequired`, `validateMaxLength` y `validatePassword` en `helpers/validations.js`, con tests.
- [x] `authFields.js` y `userFields.jsx` los usan; no queda ningún regex duplicado.
- [x] Sin cambios visibles (la regla nueva de contraseña es AUT-05), salvo dos mensajes que quedan unificados (ver Notas).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/helpers/validations.js`
- `frontend/src/auth/authFields.js`
- `frontend/src/components/Users/userFields.jsx`
- `frontend/src/components/Fees/feeFields.jsx`, `Genres/genreFields.jsx`, `Movies/movieFields.js` y `Screens/screenFields.jsx`: tenían el mismo "obligatorio + largo máximo" copiado

## Reglas

- [[catedra-frontend]] §3, §8

## Depende de

- [[FND-03]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/BAS-05.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/catedra-frontend.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md`
- `brain/03-decisiones/0020-contrasena-segura-en-back-y-front.md` y `brain/08-backlog/tareas/AUT-05.md` (para no adelantar la regla nueva)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint`, `npm run build` y `npm run test` en verde desde `frontend/` (89 tests con `dev` ya mergeado; 10 nuevos en `helpers/validations.test.js`).
- Con Playwright, contra la API y la base locales:
  - `/registro`: "abc" da "El email no tiene un formato válido"; "corta" y 101 caracteres dan "La contraseña debe tener entre 8 y 100 caracteres"; vacío da "El email es obligatorio"; con datos válidos no queda ningún error.
  - `/admin/clientes` (como admin): nombre de 101 caracteres, "mal@formato" y una contraseña de 7 caracteres muestran los tres mensajes.
  - `/admin/generos`: guardar vacío muestra "El nombre es obligatorio".
  - Sin errores en la consola.
- `grep` de `EMAIL_PATTERN` y `MIN_PASSWORD_LENGTH` en `src/`: solo quedan en `helpers/validations.js` (y el import de `MIN_PASSWORD_LENGTH` en `userFields.jsx` para el placeholder).
- No verificado: el cambio de contraseña desde el perfil y las ABM de cargos, salas y películas en el navegador (usan los mismos helpers, cubiertos por los tests).

### Revisión rápida

Para probar:

1. En `/registro`, escribir un email sin dominio y una contraseña de 5 letras, y salir del campo: aparecen los mensajes de formato y de "entre 8 y 100 caracteres".
2. Como admin, en `/admin/clientes`, poner un email inválido en el alta: el mensaje es el mismo que en el registro.

Para mirar:

1. `frontend/src/helpers/validations.js`
2. `frontend/src/components/Users/userFields.jsx`

## Notas

- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/24
