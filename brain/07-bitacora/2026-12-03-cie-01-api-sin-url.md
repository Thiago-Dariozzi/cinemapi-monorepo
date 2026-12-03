---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — CIE-01: capa api sin URL por defecto

## Qué se hizo

- [[CIE-01]]: `httpClient.js` ya no cae en `http://localhost:5288/api`; si falta `VITE_API_URL`, falla al cargar con un mensaje claro (cátedra §3).
- `updateGenre` y `updateUser` dejan de devolver un ítem con `isActive: true` fijo: `useEntityCrud` ya mezcla lo enviado con el ítem de la lista. `updateScreen` deja de calcular `capacity`, que nadie usa.
- Tests: `api/httpClient.test.js` y un caso de edición en `useEntityCrud.test.jsx` (92 en total). Los tests usan `VITE_API_URL=http://api.test` desde `vite.config.js`.
- Probado con Playwright: el error sin URL y la edición de género, cliente y sala contra la API.
- [[BAS-05]] pasa a `hecha` (PR #24 mergeado).

## Decisiones

- Ninguna nueva. Thiago decidió hacer CIE-01 aunque [[ENT-06]] siga pendiente: no comparten archivos.

## Notas afectadas

- [[CIE-01]], [[CIE-05]], [[frontend]], [[testing-frontend]]

## Pendientes

- El deploy ([[CIE-05]]) tiene que pasar `VITE_API_URL` al build: sin ella la app no arranca.
- El primer intento del script de Playwright creó un género "CIE" desde el formulario de alta; se dio de baja por la API en la misma sesión.
