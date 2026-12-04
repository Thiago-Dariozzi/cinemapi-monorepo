---
id: PAG-01
titulo: "Cartelera según la cátedra"
epica: PAG
tipo: refactor
estado: en revision
depende_de: [GEN-04, BAS-02]
orden: 29
archivos: ["frontend/src/components/billboard/billboardPage/BillboardPage.jsx", "frontend/src/components/billboard/billboardFilters/BillboardFilters.jsx", "frontend/src/components/billboard/filterChip/FilterChip.jsx", "frontend/src/components/billboard/posterCard/PosterCard.jsx", "frontend/src/components/billboard/moviePoster/MoviePoster.jsx"]
actualizado: 2026-12-04
---

# PAG-01 — Cartelera según la cátedra

Épica: [[PAG]]

## Descripción

`BillboardFilters` define `Chip` adentro del mismo archivo; `PosterCard` puede ser una `Card`.

## Criterios de aceptación

- [x] Un componente por carpeta (`Chip` en la suya): `FilterChip`, con un `Button` de react-bootstrap.
- [x] `PosterCard` con `Card` de react-bootstrap.
- [x] Se mantienen los filtros `?genero=&fecha=` en la URL.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `pages/BillboardPage.jsx` (movido) → `frontend/src/components/billboard/billboardPage/BillboardPage.jsx` (+ test)
- `components/Billboard/BillboardFilters.jsx` (movido) → `frontend/src/components/billboard/billboardFilters/BillboardFilters.jsx`
- `frontend/src/components/billboard/filterChip/FilterChip.jsx` (nuevo: el `Chip` que estaba adentro de `BillboardFilters`)
- `components/Billboard/PosterCard.jsx` (movido) → `frontend/src/components/billboard/posterCard/PosterCard.jsx`
- `components/Billboard/MoviePoster.jsx` (movido) → `frontend/src/components/billboard/moviePoster/MoviePoster.jsx` (+ test)
- `components/Billboard/ShowtimeSchedule.jsx` → `frontend/src/components/billboard/showtimeSchedule/ShowtimeSchedule.jsx`: solo se mueve (ver Notas); se migra en [[PAG-02]]
- `frontend/src/App.jsx`, `frontend/src/pages/MovieDetailPage.jsx` y `frontend/src/components/catalog/movieCard/MovieCard.jsx`: los imports nuevos
- `frontend/src/index.css`: se borran los estilos de la cartelera (`.billboard__*`, `.billboard-filters*`, `.poster-grid`, `.poster-card__*` y el afiche de respaldo)

## Reglas

- [[catedra-frontend]] §3, §4

## Depende de

- [[GEN-04]]
- [[BAS-02]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/PAG-01.md`
- `brain/08-backlog/tareas/PAG-02.md` y `PAG-06.md` (quién usa todavía los chips viejos)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §5)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 210/210 (10 nuevos: `BillboardPage` con 7 casos contra un `fetch` falso y `MoviePoster` con 4).
- Con Playwright contra la API real, sin sesión, en `/cartelera` (1280 px y 390 px):
  - 31 películas en cards de react-bootstrap con el género en un `Badge`, la duración y "Ver horarios";
  - cada uno de los 12 géneros pone `?genero=<id>` en la URL, queda marcado (`aria-pressed`) y pide la cartelera filtrada; un género sin películas muestra "No hay películas con esos filtros." y "Ver toda la cartelera" vuelve a `/cartelera` con las 31;
  - "Mañana" pone `?fecha=2026-12-05` (6 películas) y la card lleva a `/cartelera/<id>?dia=2026-12-05`; al volver, el filtro sigue elegido;
  - `?fecha=2000-01-01` se ignora y queda marcado "Todos";
  - los afiches que no cargan muestran el ícono `Film` y el título, sin emoji; en `/admin/peliculas` el afiche sigue midiendo 360 px de alto y en la ficha, 260 × 390;
  - en el celular no hay scroll horizontal. Sin errores en la consola.
- No verificado en el navegador: el error al cargar la cartelera o los géneros; los cubren los tests.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/cartelera` (sin sesión) | Mirar la grilla | Cards con afiche, título, género en un `Badge`, duración y "Ver horarios"; un afiche sin imagen muestra un ícono y el título, sin emoji |
| 2 | La misma pantalla | Elegir un género y después "Mañana" | La URL suma `?genero=…&fecha=…`, los dos chips quedan amarillos y la grilla se filtra |
| 3 | La misma pantalla | Elegir un género sin películas y tocar "Ver toda la cartelera" | Aviso "No hay películas con esos filtros."; el botón limpia la URL y vuelve la cartelera completa |
| 4 | Una card con "Mañana" elegido | Tocarla | Abre la ficha con `?dia=` del día elegido |

Mirar en el código:

- `frontend/src/components/billboard/billboardPage/BillboardPage.jsx`: los filtros leídos de la URL, los handlers y `renderMovies()`.
- `frontend/src/components/billboard/filterChip/FilterChip.jsx` y `posterCard/PosterCard.jsx`: el chip y la card con react-bootstrap.

## Notas

- El área es `components/billboard/`, como dice [[frontend]]. La página se mudó de `pages/` como las pantallas del staff se mudaron a `catalog/`.
- `ShowtimeSchedule` (de [[PAG-02]]) se mudó sin cambios a `billboard/showtimeSchedule/`: si quedaba en `components/Billboard/` y lo nuevo en `components/billboard/`, en Windows y macOS (que no distinguen mayúsculas) las dos carpetas serían la misma.
- `FilterChip` recibe `value` y `onSelect`, y arma su propio `handleClick`: así los chips de la lista no llevan una función flecha en el JSX. [[PAG-02]] puede usarlo para los días de la ficha.
- El día de la URL se acepta solo si es uno de los próximos 7. Se sacó `isDateKey`, que validaba lo mismo dos veces (devolución de los profesores); `isDateKey` sigue en `utils/dates.js` porque lo usa Reportes.
- `MoviePoster` ya no necesita que quien lo usa le pase `key={imageUrl}`: guarda qué URL falló y, si cambia, vuelve a probar. El respaldo es el ícono `Film` en lugar del emoji 🎬 (pendiente desde [[ENT-05]]).
- El aviso "Ver horarios" que aparecía al pasar el mouse pasó al pie de la card, así también se ve en el celular.
- Siguen en `index.css` `.chip-row`, `.filter-chip*` y `.genre-tag` porque los usan la ficha ([[PAG-02]]) y Reportes ([[PAG-06]]).
- Esta rama salió de la de [[ENT-06]] (#45), que salió de la de [[ENT-05]] (#44), porque tocan las mismas notas del vault. Las dos ya se mergearon y pasan a `hecha` en esta rama.
- PR: [#46](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/46)
