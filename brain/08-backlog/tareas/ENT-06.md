---
id: ENT-06
titulo: "Funciones: dividir MovieFunctionsPanel y quitar el N+1"
epica: ENT
tipo: refactor
estado: pendiente
depende_de: [ENT-05, BAS-03]
orden: 28
archivos: ["frontend/src/components/Showtimes/MovieFunctionsPanel.jsx", "frontend/src/hooks/useMovieShowtimes.js"]
actualizado: 2026-11-30
---

# ENT-06 — Funciones: dividir MovieFunctionsPanel y quitar el N+1

Épica: [[ENT]]

## Descripción

`MovieFunctionsPanel` tiene 401 líneas y cada card pide todas las salas y todas las películas (3 pedidos por película). Tiene labels sin asociar, `window.confirm` y comentarios en español.

## Criterios de aceptación

- [ ] Hook `useMovieShowtimes(movieId)` (funciones, alta, baja y ocupación con `ignore`).
- [ ] Componentes `ShowtimeList` y `ShowtimeForm` (react-bootstrap), cada uno en su carpeta.
- [ ] Salas y películas por props desde `MovieDashboard`: 1 pedido de funciones por película, no 3.
- [ ] `ConfirmModal` al borrar una función; toasts; labels con `controlId`.
- [ ] Se mantiene el aviso de superposición antes de guardar (el back valida igual).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Showtimes/MovieFunctionsPanel.jsx`
- `frontend/src/hooks/useMovieShowtimes.js`

## Reglas

- [[catedra-frontend]] §4, §6
- [[reglas-de-catalogo]]
- [[react-oficial]] (fetch en efectos)

## Depende de

- [[ENT-05]]
- [[BAS-03]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Desde [[ENT-05]], `MovieDashboard` carga salas y películas una vez y el panel las recibe por props (`screens`, `movies`): ya hay 1 pedido de funciones por película. Falta el resto de los criterios.
- PR:
