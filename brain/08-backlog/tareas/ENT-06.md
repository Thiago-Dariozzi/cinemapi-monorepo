---
id: ENT-06
titulo: "Funciones: dividir MovieFunctionsPanel y quitar el N+1"
epica: ENT
tipo: refactor
estado: en revision
depende_de: [ENT-05, BAS-03]
orden: 28
archivos: ["frontend/src/components/catalog/movieShowtimes/MovieShowtimes.jsx", "frontend/src/components/catalog/showtimeList/ShowtimeList.jsx", "frontend/src/components/catalog/showtimeForm/ShowtimeForm.jsx", "frontend/src/hooks/useMovieShowtimes.js", "frontend/src/hooks/useScreenOccupancy.js"]
actualizado: 2026-12-04
---

# ENT-06 — Funciones: dividir MovieFunctionsPanel y quitar el N+1

Épica: [[ENT]]

## Descripción

`MovieFunctionsPanel` tiene 401 líneas y cada card pide todas las salas y todas las películas (3 pedidos por película). Tiene labels sin asociar, `window.confirm` y comentarios en español.

## Criterios de aceptación

- [x] Hook `useMovieShowtimes(movieId)` (funciones, alta, baja y ocupación con `ignore`). La ocupación quedó en un hook aparte, `useScreenOccupancy(screenId, date)`, porque depende de la sala y la fecha que se eligen en el formulario y no de la película (ver Notas).
- [x] Componentes `ShowtimeList` y `ShowtimeForm` (react-bootstrap), cada uno en su carpeta.
- [x] Salas y películas por props desde `MovieDashboard`: 1 pedido de funciones por película, no 3 (hecho en [[ENT-05]]).
- [x] `ConfirmModal` al borrar una función; toasts; labels con `controlId`.
- [x] Se mantiene el aviso de superposición antes de guardar (el back valida igual).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `components/Showtimes/MovieFunctionsPanel.jsx` (borrado) → `frontend/src/components/catalog/movieShowtimes/MovieShowtimes.jsx` (+ test)
- `frontend/src/components/catalog/showtimeList/ShowtimeList.jsx`
- `frontend/src/components/catalog/showtimeForm/ShowtimeForm.jsx` (+ `ShowtimeForm.helpers.js` y test)
- `frontend/src/hooks/useMovieShowtimes.js`
- `frontend/src/hooks/useScreenOccupancy.js`
- `frontend/src/components/catalog/movieCard/MovieCard.jsx` (+ test): usa `MovieShowtimes`
- `frontend/src/index.css`: se borran los estilos del panel (`.functions-*` menos `.functions-muted`, que usan las compras), `.form-input--compact`, `.form-input--error`, `.btn--primary`, `.btn--delete` y `.btn--delete-sm`

## Reglas

- [[catedra-frontend]] §4, §6
- [[reglas-de-catalogo]]
- [[react-oficial]] (fetch en efectos)

## Depende de

- [[ENT-05]]
- [[BAS-03]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/ENT-06.md`
- `brain/08-backlog/tareas/ENT-05.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/02-dominio/reglas-de-catalogo.md` (funciones: 15 min de limpieza, bordes que se tocan, hora local)
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§4, §5, §6)
- `brain/05-catedra/react-oficial.md` (fetch en efectos, estado derivado)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 200/200 (14 nuevos: `MovieShowtimes` con 7 casos contra un `fetch` falso, tipeando en los `DatePicker`, y `ShowtimeForm.helpers` con 7).
- Con Playwright contra la API real, como Admin, en `/admin/peliculas` (1280 px y 390 px):
  - con 31 películas, 1 pedido de funciones por película y 1 de salas para toda la pantalla (el doble en `npm run dev` por el `StrictMode`);
  - "Ver funciones (3)" lista cada función con sala, fecha y precio con `formatMoney` ("$ 12,96");
  - "Guardar función" vacío marca los cuatro campos ("Elegí una sala", "Elegí una fecha", "Elegí la hora de inicio", "El precio es obligatorio");
  - con sala, fecha (dentro de 200 días) y 10:00, avisa "Sala libre ese día." y crea la función con un toast; la lista suma "$ 3.200,00";
  - otra a las 10:30 en la misma sala avisa en rojo "Se superpone con … (10:00 a. m. a 01:05 p. m.)" y al guardar sale el toast "Esa franja se superpone…" sin mandar el alta;
  - eliminar pide `ConfirmModal` con la sala y la fecha, y la función se va con un toast (quedó todo como estaba);
  - en el celular no hay scroll horizontal. Sin errores en la consola.
- No verificado en el navegador: el error al cargar las funciones con "Reintentar" y la baja rechazada por el back; los cubren los tests.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/peliculas` (Admin) | "Ver funciones" en una película con funciones | Lista con sala, fecha, hora y precio con formato `$ 1.234,56`, sin emoji |
| 2 | La misma card | "Agregar función", elegir una sala, una fecha y una hora que pise una función existente | Aviso rojo "Se superpone con …"; al guardar, un toast y no se crea |
| 3 | La misma card | Cambiar a una hora libre y guardar | Toast "Función creada correctamente", el formulario se cierra y la función aparece en la lista |
| 4 | La misma card | Eliminar la función creada | Pide confirmación con la sala y la fecha; al confirmar, toast y desaparece |

Mirar en el código:

- `frontend/src/hooks/useMovieShowtimes.js` y `useScreenOccupancy.js`: los pedidos con `ignore` y el alta y la baja en los handlers.
- `frontend/src/components/catalog/showtimeForm/ShowtimeForm.jsx` y `ShowtimeForm.helpers.js`: el formulario con `controlId` y el cálculo de la superposición.
- `frontend/src/components/catalog/showtimeList/ShowtimeList.jsx`: el `ConfirmModal`.

## Notas

- `MovieFunctionsPanel` (397 líneas, con `window.confirm`, emoji y estilos propios) se divide en `MovieShowtimes` (botones y estado de la lista), `ShowtimeList` y `ShowtimeForm`, en `components/catalog/` junto a las películas.
- La ocupación de la sala no entró en `useMovieShowtimes`: depende de la sala y la fecha que se eligen en el formulario, así que va en `useScreenOccupancy(screenId, date)`, que usa `ShowtimeForm`. El criterio pedía todo en un hook; así cada hook tiene una sola dependencia.
- "Hoy" se calcula en cada render (`startOfToday()`) en vez de guardarse en un estado: no cambia, así que no es estado (devolución de los profesores).
- Los errores del formulario siguen el patrón de `EntityForm`: aparecen al salir del campo o al guardar, y el foco va a la sala o al precio. "Guardar función" solo se deshabilita mientras guarda o mientras consulta la ocupación.
- Los errores al crear o borrar salen en un toast (antes eran un texto rojo en la card) y el formulario conserva lo cargado.
- Los `DatePicker` usan `Form.Control` como `customInput`, así el `Form.Label` queda asociado por `controlId`.
- "Ver funciones" lleva `border border-warning` como los otros botones outline: el `.btn` global de `index.css` les saca el borde; se va cuando se limpie ese `.btn`.
- Esta rama sale de la de [[ENT-05]] ([#44](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/44), ya mergeado) porque toca los mismos archivos de `catalog/` y las mismas notas del vault.
- PR: [#45](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/45)
