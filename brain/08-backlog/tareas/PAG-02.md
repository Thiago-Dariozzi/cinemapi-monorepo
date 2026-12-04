---
id: PAG-02
titulo: "Ficha de película según la cátedra"
epica: PAG
tipo: refactor
estado: en revision
depende_de: [PAG-01, AUT-04]
orden: 30
archivos: ["frontend/src/components/billboard/movieDetailPage/MovieDetailPage.jsx", "frontend/src/components/billboard/movieSchedule/MovieSchedule.jsx", "frontend/src/components/billboard/showtimeSchedule/ShowtimeSchedule.jsx", "frontend/src/components/billboard/showtimeSlot/ShowtimeSlot.jsx"]
actualizado: 2026-12-04
---

# PAG-02 — Ficha de película según la cátedra

Épica: [[PAG]]

## Descripción

`MovieDetailPage` define `MovieSchedule` en el mismo archivo.

## Criterios de aceptación

- [x] `MovieSchedule` en su carpeta. También `ShowtimeSlot`, que era el JSX de cada función adentro de `ShowtimeSchedule`.
- [x] "Comprar" sin sesión sigue yendo al login y volviendo (con el día elegido y el aviso en el login).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `pages/MovieDetailPage.jsx` (movido) → `frontend/src/components/billboard/movieDetailPage/MovieDetailPage.jsx` (+ test)
- `frontend/src/components/billboard/movieSchedule/MovieSchedule.jsx` (nuevo: estaba adentro de `MovieDetailPage`)
- `frontend/src/components/billboard/showtimeSchedule/ShowtimeSchedule.jsx`: chips de los días con `FilterChip` y funciones en un `Row` / `Col`
- `frontend/src/components/billboard/showtimeSlot/ShowtimeSlot.jsx` (nuevo, + `ShowtimeSlot.helpers.js` y test)
- `frontend/src/App.jsx`: el import nuevo
- `frontend/src/index.css`: se borran los estilos de la ficha (`.movie-detail__*` menos el ancho del afiche, `.schedule__day-title`, `.showtime-grid`, `.showtime-slot*`), `.genre-tag` y `.msg-info`

## Reglas

- [[catedra-frontend]] §3, §7

## Depende de

- [[PAG-01]]
- [[AUT-04]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/PAG-02.md`
- `brain/08-backlog/tareas/PAG-01.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/contrato-api.md` (`GET /movie/{id}/showtimes` → `ShowtimeDayResponse[]`)
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §7)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 221/221 (11 nuevos: `MovieDetailPage` con 8 casos contra un `fetch` falso y con sesión de cliente y de staff, y `seatsLabel` con 3).
- Con Playwright contra la API real, en `/cartelera/<id>` de una película con funciones en dos días (1280 px y 390 px):
  - la ficha muestra el género en un `Badge`, la duración y el estreno con íconos, sin emoji ni "←";
  - los chips de los días usan `FilterChip`; elegir el segundo pone `?dia=2026-12-12`, cambia el título a "Sábado, 12 de diciembre" y lista sus funciones con sala, precio y butacas libres en un `Badge`;
  - sin sesión, "Comprar" lleva al login con el aviso "Ingresá o creá tu cuenta…"; al ingresar como cliente vuelve a la ficha con `?dia=2026-12-12` y "Comprar" lleva a `/panel/funciones/<id>/comprar`;
  - como Admin se ve el aviso "Entraste como staff…" y ningún botón de compra;
  - una película que no existe muestra "No encontramos esa película…" con "Volver a la cartelera";
  - en el celular el afiche queda centrado y no hay scroll horizontal. En la consola, solo los dos 404 de la película que no existe.
- No verificado en el navegador: una función agotada, la película fuera de cartelera, sin funciones y el error de los horarios; los cubren los tests.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/cartelera` → una película (sin sesión) | Mirar la ficha | Género en un `Badge`, duración y estreno con íconos, sin emoji; chips de días y funciones en tarjetas |
| 2 | La misma ficha | Elegir otro día | La URL suma `?dia=…`, el chip queda amarillo y cambian las funciones |
| 3 | La misma ficha | "Comprar" en una función e ingresar como cliente | Pasa por el login con el aviso, vuelve a la ficha en el mismo día y "Comprar" abre la compra |
| 4 | La misma ficha como Admin | Mirar los horarios | Aviso "Entraste como staff…" y sin botones de compra |

Mirar en el código:

- `frontend/src/components/billboard/movieDetailPage/MovieDetailPage.jsx`: `handleBuy` con el login y la vuelta.
- `frontend/src/components/billboard/movieSchedule/MovieSchedule.jsx` y `showtimeSlot/ShowtimeSlot.jsx`: los estados del horario y la función comprable o no.

## Notas

- La ficha pasa de `pages/` a `components/billboard/movieDetailPage/`, como la cartelera en [[PAG-01]].
- `ShowtimeSlot` recibe `onBuy(showtime)` y arma su `handleClick`; `ShowtimeSchedule` le agrega el día. Así ninguna lista lleva una función flecha en el JSX.
- El aviso para el staff lo decide `MovieSchedule` con `isStaffUser`; la página ya no arma el texto.
- "Ver otras películas" es un `Link` con clases de botón: un `Button as={Link}` de react-bootstrap le pone `role="button"` y deja de anunciarse como link.
- El título del día pone en mayúscula solo la primera letra ("Sábado, 12 de diciembre"); con `text-capitalize` salía "12 De Diciembre".
- En la consola del navegador solo quedan los 404 de la prueba con una película que no existe: los registra el navegador, no la app.
- PR: [#47](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/47)
