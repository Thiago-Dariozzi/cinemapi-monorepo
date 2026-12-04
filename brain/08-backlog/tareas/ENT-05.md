---
id: ENT-05
titulo: "Películas según la cátedra (MovieCard sobre EntityCard)"
epica: ENT
tipo: refactor
estado: en revision
depende_de: [ENT-01]
orden: 27
archivos: ["frontend/src/components/catalog/movieDashboard/MovieDashboard.jsx", "frontend/src/components/catalog/movieContainer/MovieContainer.jsx", "frontend/src/components/catalog/movieCard/MovieCard.jsx", "frontend/src/components/catalog/newMovie/NewMovie.jsx", "frontend/src/components/catalog/movieFields.js", "frontend/src/components/ui/entityCard/EntityCard.jsx", "frontend/src/components/Showtimes/MovieFunctionsPanel.jsx"]
actualizado: 2026-12-04
---

# ENT-05 — Películas según la cátedra (MovieCard sobre EntityCard)

Épica: [[ENT]]

## Descripción

`MovieCard` (189 líneas) repite la lógica de `EntityCard`. `Dashboard` se llama así a secas y `NewMovieData.js` no sigue el formato `X.data.js` (§3).

## Criterios de aceptación

- [x] `MovieDashboard` en lugar de `Dashboard`; `NewMovie.data.js` en lugar de `NewMovieData.js`. Todo pasa a `components/catalog/` con el patrón de [[ENT-01]].
- [x] `MovieCard` usa `EntityCard`, que se extiende con `optionsSources` (el `select` de género al editar) y `children` (el panel de funciones). El afiche va en la vista de la card.
- [x] Precios con `formatMoney` (hoy `$${suggestedPrice}`).
- [x] `MovieDashboard` carga salas y películas **una vez** y se las pasa al panel de funciones (prepara ENT-06).
- [x] Toasts al editar y eliminar (hoy no hay). Ya cumplido (auditoría 2026-12-03): mensajes de `useEntityCrud` en `Dashboard`.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `components/Movies/Dashboard.jsx` → `frontend/src/components/catalog/movieDashboard/MovieDashboard.jsx` (+ test)
- `components/Movies/MovieContainer.jsx` → `frontend/src/components/catalog/movieContainer/MovieContainer.jsx`
- `components/Movies/MovieCard.jsx` → `frontend/src/components/catalog/movieCard/MovieCard.jsx` (+ `MovieCard.helpers.js` y tests)
- `components/Movies/NewMovie.jsx` y `NewMovieData.js` → `frontend/src/components/catalog/newMovie/NewMovie.jsx` y `NewMovie.data.js` (+ test)
- `components/Movies/movieFields.js` → `frontend/src/components/catalog/movieFields.js` (+ test, que antes estaba en `MovieCard.test.jsx`)
- `components/Movies/externalMovieSearch/` → `frontend/src/components/catalog/externalMovieSearch/` (sin cambios)
- `frontend/src/components/ui/entityCard/EntityCard.jsx`: `optionsSources` y `children`
- `frontend/src/components/Showtimes/MovieFunctionsPanel.jsx`: recibe `screens` y `movies` por props y maneja solo si la lista está abierta
- `frontend/src/App.jsx`: el import
- `frontend/src/index.css`: se borran los estilos de la card vieja (`.movie-card*`, `.movie-image`, `.movie-info`, `.movie-title`, `.movie-details`, `.movie-synopsis`, `.status-badge`, `.status-active`, `.status-inactive`, `.btn--save`, `.msg-inline-error--sm`) y queda `.movie-card__poster` para el alto del afiche

## Reglas

- [[catedra-frontend]] §3, §4, §6
- [[0011-front-componentes-genericos]]

## Depende de

- [[ENT-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/ENT-05.md`
- `brain/08-backlog/tareas/ENT-06.md` (lo que prepara esta tarea)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/03-decisiones/0011-front-componentes-genericos.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §6)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 186/186 (17 nuevos: `MovieDashboard` con 3 casos contra un `fetch` falso, `MovieCard` con 5, `MovieCard.helpers` con 3, `movieFields` con 5 y uno más en `NewMovie`; reemplazan los 6 de `MovieCard.test.jsx`).
- Con Playwright contra la API real, como Admin, en `/admin/peliculas` (1280 px y 390 px):
  - título "Películas" con el ícono `Film`; cada card con el afiche, el género, la duración, el precio sugerido con `formatMoney` ("$ 4.500,50") y el `Badge` "En cartelera" / "Fuera de cartelera";
  - al cargar la pantalla con 31 películas: 1 pedido de películas, 1 de géneros, 1 de salas y 1 de funciones por película (en `npm run dev` se ven el doble por el `StrictMode`); antes eran 3 por película. Al abrir "Agregar función", el `select` tiene las 20 salas sin pedirlas de nuevo;
  - el alta arranca con "Minutos" vacío; se crea una película con precio 4500,5; al editarla, la fecha y el género vienen cargados, y sacarle el precio y la cartelera se ve al guardar;
  - eliminar pide `ConfirmModal` con el título y la película desaparece (quedó todo como estaba);
  - en el celular no hay scroll horizontal. Sin errores en la consola.
- No verificado en el navegador: el estado de error con "Reintentar"; lo cubre el test.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/peliculas` (Admin) | Mirar la pantalla | Título con ícono (sin emoji); cada película con afiche, género, duración, precio con formato `$ 1.234,56` y el badge de cartelera |
| 2 | `/admin/peliculas` | Editar una película | La fecha y el género vienen cargados; al guardar sale un toast y la card cambia |
| 3 | `/admin/peliculas` | Eliminar una película de prueba | Pide confirmación con el título; al confirmar sale un toast |
| 4 | `/admin/peliculas` con la pestaña Network abierta | Recargar | Un solo pedido a `/api/screen` (dos en dev por el `StrictMode`), no uno por película |

Mirar en el código:

- `frontend/src/components/catalog/movieCard/MovieCard.jsx`: la vista con `EntityCard` y el panel como `children`.
- `frontend/src/components/ui/entityCard/EntityCard.jsx`: `optionsSources` y `children`.
- `frontend/src/components/catalog/movieDashboard/MovieDashboard.jsx`: películas, géneros y salas cargados una vez.

## Notas

- Las películas pasan a `catalog/` como las demás entidades del staff ([[ENT-04]]), con el buscador de TMDB al lado del alta.
- `EntityCard` no tenía cómo mostrar un `select` al editar ni algo debajo de los botones. Se extendió el genérico ([[0011-front-componentes-genericos]]) con `optionsSources`, igual que `EntityForm`, y con `children`, que solo se ven fuera de la edición.
- La edición en la card ahora funciona como en las demás entidades: al guardar con un error, marca los campos y pone el foco en el primero. Ya no deshabilita "Guardar" ni lista lo que falta (eso queda en el alta, con `showMissingFields`).
- Los géneros también se cargan una sola vez: antes los pedían el `Dashboard` y el `NewMovie` por separado. Las películas que necesita el panel (para calcular la superposición) son la misma lista de la pantalla, así que no hay pedido extra.
- El panel recibe la duración como número: después de editar, la lista guarda lo que vino del formulario (texto) y "120" + 15 daba "12015".
- El afiche sin imagen sigue mostrando el emoji 🎬 porque `MoviePoster` es de la cartelera ([[PAG-01]]); el resto del panel de funciones (estilos propios, emoji, `window.confirm`) es [[ENT-06]].
- Esta rama sale de la de [[ENT-04]] (#43, ya mergeado) porque tocan las mismas notas del vault; en la misma rama, [[ENT-04]] pasa a `hecha`.
- PR: [#44](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/44)
