---
id: GEN-04
titulo: "EntityGrid con Row/Col y estados de carga, vacío y error"
epica: GEN
tipo: refactor
estado: en revision
depende_de: [BAS-01]
orden: 21
archivos: ["frontend/src/components/common/EntityGrid.jsx", "frontend/src/components/common/LoadState.jsx"]
actualizado: 2026-12-03
---

# GEN-04 — EntityGrid con Row/Col y estados de carga, vacío y error

Épica: [[GEN]]

## Descripción

`EntityGrid` con `Row` / `Col`. `LoadState.jsx` tiene 3 componentes en un archivo: se separa en uno por carpeta.

## Criterios de aceptación

- [x] `components/ui/entityGrid/`, `ui/loadingState/` (con `Spinner`), `ui/errorState/` y `ui/emptyState/`.
- [x] Todos los imports actualizados.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/EntityGrid.jsx` → `frontend/src/components/ui/entityGrid/EntityGrid.jsx` (+ test)
- `frontend/src/components/common/LoadState.jsx` → `ui/loadingState/LoadingState.jsx`, `ui/errorState/ErrorState.jsx` y `ui/emptyState/EmptyState.jsx` (+ un test cada uno)
- Los seis `*Container.jsx` / `PurchaseList.jsx` que usan la grilla, y `BillboardPage`, `MovieDetailPage` y `ReportsPage`, que usan los estados
- `frontend/src/index.css`: sin `.entity-grid`, `.movies-grid` ni `.state-block*`

## Reglas

- [[catedra-frontend]] §3, §4

## Depende de

- [[BAS-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/GEN-04.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4)
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 109/109 (6 tests nuevos: grilla y los tres estados).
- Con Playwright, como SuperAdmin contra la API real (1280 px y 390 px):
  - `/admin/peliculas`, `generos`, `salas`, `ventas`, `clientes` y `cargos`: 3 cards por fila en escritorio y 1 en el celular, sin scroll horizontal;
  - `/cartelera` con la API demorada y después con un 500 simulado: primero "Cargando la cartelera..." con el spinner, después el `Alert` con el `detail` y "Reintentar"; al reintentar con la API normal aparecen las películas y el error se va;
  - `/admin/reportes` se ve igual que antes.
- No verificado: el estado vacío de la cartelera en el navegador (con los datos de prueba siempre hay películas); lo cubre el test de `EmptyState`.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos` (y `/admin/ventas`) | Mirar la grilla y achicar la ventana | 3 cards por fila en pantalla ancha, 2 en mediana y 1 en el celular |
| 2 | `/cartelera` con la API apagada | Recargar la página | "Cargando la cartelera..." y después un aviso rojo con "Reintentar" |
| 3 | La misma página | Levantar la API y apretar "Reintentar" | Aparecen las películas |

Mirar en el código:

- `frontend/src/components/ui/entityGrid/EntityGrid.jsx`: `Row` / `Col` con la `key` en la `Col`.
- `frontend/src/components/ui/errorState/ErrorState.jsx`: `Alert` + `Button`, sin CSS propio.

## Notas

- `EntityGrid` ahora pone la `key` en cada `Col` (con el `id` del item), así que los `renderItem` de los contenedores ya no la llevan. Se sacó la prop `className`: la única que la usaba era `MovieContainer` (`movies-grid`).
- `.movie-card` pasó de `width: 300px` a `height: 100%` para llenar su columna. La card de película en sí se rehace en [[ENT-05]].
- "Reintentar" es un `Button variant="danger"`: los botones *outline* pierden el borde por la regla vieja `.btn { border: none }` de `index.css`, que se va en las tareas que siguen.
- Boy scout: comillas dobles en los archivos tocados.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/36
