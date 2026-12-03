---
id: CIE-01
titulo: "Capa api: sin URL por defecto y mapeos revisados"
epica: CIE
tipo: refactor
estado: en revision
depende_de: [ENT-06]
orden: 36
archivos: ["frontend/src/api/*.js", "frontend/vite.config.js"]
actualizado: 2026-12-03
---

# CIE-01 — Capa api: sin URL por defecto y mapeos revisados

Épica: [[CIE]]

## Descripción

`httpClient.js` tiene `?? "http://localhost:5288/api"` (la cátedra dice "nunca hardcodees la URL", §3); `updateGenre` devuelve `isActive: true` fijo.

## Criterios de aceptación

- [x] Sin URL por defecto: si falta `VITE_API_URL`, un error claro al arrancar.
- [x] Los mapeos coinciden con [[contrato-api]].
- [x] Los archivos tocados quedan con 4 espacios, comillas dobles, `;` y sin comentarios en español (boy scout).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/api/*.js`
- `frontend/vite.config.js`: `VITE_API_URL` para los tests

## Reglas

- [[catedra-frontend]] §3
- [[0010-front-capa-api-separada]]

## Depende de

- [[ENT-06]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/CIE-01.md`
- `brain/08-backlog/tareas/ENT-06.md` (la dependencia pendiente) y `brain/08-backlog/tareas/CIE-05.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/04-arquitectura/contrato-api.md`
- `brain/05-catedra/catedra-frontend.md` (§3)
- `brain/03-decisiones/0010-front-capa-api-separada.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint`, `npm run build` y `npm run test` en verde desde `frontend/`, con 92 tests (3 nuevos: dos de `api/httpClient.test.js` y uno de edición en `useEntityCrud.test.jsx`).
- Con Playwright:
  - un `vite` sin `VITE_API_URL` (`--mode sinurl`, que no lee `.env.development`): la página queda vacía y el error es "Falta VITE_API_URL: configurala en .env.development o en .env.local (ver .env.example)";
  - contra la API y la base locales, como admin: editar el nombre de un género, de un cliente y de una sala actualiza la card y conserva "✅ Activo" / "✅ Activa" y los "lugares" de la sala; después se volvió cada nombre al original. Sin errores en la consola.
- Mapeos revisados contra [[contrato-api]]: géneros, usuarios, salas, cargos, películas, funciones, compras, reportes y auth coinciden.
- No verificado en el navegador: la edición de películas y de cargos (sus funciones `update` no cambiaron de comportamiento: la de películas ya no devolvía nada y la de cargos sigue devolviendo lo enviado).

### Revisión rápida

Para probar:

1. Renombrar `frontend/.env.development` y correr `npm run dev`: la página queda en blanco y la consola dice "Falta VITE_API_URL…". Volver a dejar el archivo como estaba.
2. Como admin, editar el nombre de un cliente en `/admin/clientes`: la card muestra el nombre nuevo y sigue "✅ Activo".

Para mirar:

1. `frontend/src/api/httpClient.js`
2. `frontend/src/api/userApi.js`

## Notas

- Dependía de [[ENT-06]], que sigue pendiente. Thiago decidió hacerla igual (2026-12-03): CIE-01 solo toca `api/` y ENT-06 no, así que la dependencia era de orden y no técnica.
- `updateGenre` y `updateUser` devolvían el ítem armado a mano con `isActive: true` fijo. Como `useEntityCrud` ya mezcla lo enviado con el ítem de la lista (`mergeResult`), ahora no devuelven nada y el ítem conserva su `isActive` real. `updateMovie` queda igual de corta, y `updateScreen` deja de calcular `capacity`, que el front no usa.
- El build de producción (`npm run build`) no lee `.env.development`: antes caía en silencio en `localhost:5288`, ahora falla al cargar si no se pasa `VITE_API_URL`. Quedó anotado en [[CIE-05]] para el deploy.
- Los tests corren en modo `test`, que tampoco lee `.env.development`: `vite.config.js` les da `VITE_API_URL=http://api.test`.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/25
