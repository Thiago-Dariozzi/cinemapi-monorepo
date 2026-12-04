---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — ENT-06: Funciones según la cátedra

## Qué se hizo

- [[ENT-06]]: `MovieFunctionsPanel` se divide en `MovieShowtimes`, `ShowtimeList` y `ShowtimeForm` (react-bootstrap) dentro de `components/catalog/`, con los hooks `useMovieShowtimes` y `useScreenOccupancy`.
- Borrar una función pide `ConfirmModal`; alta y baja con toasts; labels con `controlId`; sin emoji ni `window.confirm`.
- El aviso de superposición se mantiene, con el cálculo en `ShowtimeForm.helpers.js` y su test (15 min de limpieza, bordes que se tocan sin chocar).
- Se borran de `index.css` los estilos del panel viejo.
- 200 tests en total. Probado con Playwright contra la API como Admin, dejando las funciones como estaban.

## Decisiones

- Ninguna nueva. La ocupación de la sala quedó en su propio hook en vez de en `useMovieShowtimes` (anotado en la tarea).

## Notas afectadas

- [[ENT-06]], [[frontend]], [[testing-frontend]], [[pantallas-por-rol]], [[REV-07]], [[REV-09]], [[FIN]]; `frontend/README.md`.

## Pendientes

- Siguen [[PAG-01]] a [[PAG-06]] (menos PAG-04).
- La rama sale de la de [[ENT-05]]; cuando se mergee #44, ENT-05 pasa a `hecha`.
