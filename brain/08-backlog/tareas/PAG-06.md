---
id: PAG-06
titulo: "Reportes según la cátedra"
epica: PAG
tipo: refactor
estado: en revision
depende_de: [GEN-04]
orden: 34
archivos: ["frontend/src/components/reports/*", "frontend/src/index.css"]
actualizado: 2026-12-04
---

# PAG-06 — Reportes según la cátedra

Épica: [[PAG]]

## Descripción

`ReportsPage` define `SalesSection` y `OccupancySection` en el mismo archivo.

## Criterios de aceptación

- [x] Las secciones en sus carpetas: `SalesReport` y `OccupancyReport`, cada una con su estado (el rango o el día) y su pedido, y `ReportsPage` solo con el título y las dos secciones.
- [x] Formularios de rango con `Form` de react-bootstrap (`Form.Group controlId`, `Form.Label`, `Form.Control type="date"`, `Row` / `Col` y `Button`), dentro de una `Card`; los rangos rápidos son `FilterChip`.
- [x] El front solo muestra lo que suma el back: las tarjetas y los totales de las tablas salen del reporte. Tampoco valida el rango: lo valida el back y su mensaje se muestra tal cual (ver Notas).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `pages/ReportsPage.jsx` (movido) → `frontend/src/components/reports/reportsPage/ReportsPage.jsx` (+ test)
- `frontend/src/components/reports/salesReport/SalesReport.jsx` y `occupancyReport/OccupancyReport.jsx` (nuevos: estaban adentro de `ReportsPage`)
- `components/Reports/reportRange.js` (movido) → `frontend/src/components/reports/salesReport/SalesReport.helpers.js` (+ test): los rangos rápidos y el de arranque, sin `validateRange`
- `components/Reports/ReportRangeForm.jsx` y `OccupancyDateForm.jsx` (movidos) → `frontend/src/components/reports/reportRangeForm/` y `occupancyDateForm/`, con `Form`
- `components/Reports/SummaryCards.jsx` (movido) → `frontend/src/components/reports/summaryCards/SummaryCards.jsx`, con `Row` / `Col` / `Card`
- `components/Reports/MovieSalesTable.jsx` y `OccupancyTable.jsx` (movidos) → `frontend/src/components/reports/movieSalesTable/` y `occupancyTable/` (+ `OccupancyTable.helpers.js` y su test), con clases de Bootstrap en lugar de las propias
- `frontend/src/App.jsx`: el import nuevo
- `frontend/src/index.css`: se borran la sección de formularios hechos a mano (`.form-panel*`, `.form-label`, `.form-input`, `.form-select*`, `.form-field*`, `.form-row*`, `.form-checkbox*`, `.form-error-text`, `.form-body`), `.btn--submit`, `.btn--disabled`, `.msg-inline-error`, `.chip-row`, `.filter-chip*` y la de reportes; queda `.occupancy-column` (el ancho mínimo de la barra)

## Reglas

- [[catedra-frontend]] §3, §4
- [[reglas-de-catalogo]]

## Depende de

- [[GEN-04]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/PAG-06.md`
- `brain/08-backlog/tareas/PAG-01.md` (`FilterChip`)
- `brain/08-backlog/tareas/PAG-05.md` (lo que se vio de `.form-select`)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/02-dominio/reglas-de-catalogo.md` (reportes: rango de hasta 366 días, el front no suma)
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/contrato-api.md` (`GET /reports/sales` y `GET /reports/occupancy`)
- `brain/05-catedra/catedra-frontend.md` (§3, §4)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones`, `preguntas-abiertas` y la devolución de los profesores.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 247/247 (10 nuevos: `ReportsPage` con 5 casos contra un `fetch` falso y la fecha fija, `SalesReport.helpers` con 3 y `OccupancyTable.helpers` con 2).
- Con Playwright contra la API real, como Admin, en `/admin/reportes` (1280 px y 390 px):
  - título con el ícono `BarChart` (sin emoji); arranca en "Este mes" (marcado) y en el día de hoy;
  - diciembre no tiene ventas confirmadas (las de prueba quedaron canceladas): tarjetas en cero y "No hubo ventas confirmadas en ese período.";
  - "Mes anterior": "del domingo, 1 de noviembre al lunes, 30 de noviembre", tarjetas con 142 entradas, $ 2.369,21, $ 215,38 de cargos y 2 canceladas, 25 películas y la fila de total que manda el back;
  - "desde" 20/12 y "hasta" 01/12 → "La fecha 'desde' no puede ser posterior a la fecha 'hasta'." sin "Reintentar"; desde 2024 → "El rango del reporte no puede superar los 366 días."; con "desde" vacío el navegador no envía el formulario (`required`);
  - ocupación de hoy (5 funciones) y del 8/12 (6 funciones, "3 / 894 · 0,3 %");
  - en el celular no hay scroll horizontal. En la consola, solo los dos 400 provocados a propósito.
- Como se borró el `.form-select` propio, también se miraron Ventas, Películas (el select de género) y Clientes: los `Form.Select` quedan con el estilo de Bootstrap y a la misma altura que los `Form.Control`.
- No verificado en el navegador: un error 500 de un reporte; lo cubre el test.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/reportes` (como Admin) | Tocar "Mes anterior" | Se marca el chip, cambian las fechas y se ven las tarjetas y la tabla por película con su total; sin emoji |
| 2 | La misma sección | Poner "desde" después de "hasta" y "Ver reporte" | El mensaje del back en rojo, sin "Reintentar" |
| 3 | Ocupación | Elegir otro día y "Ver ocupación" | "Funciones del …" de ese día con la barra de cada función |
| 4 | `/admin/peliculas` y `/admin/ventas` | Mirar los selects | Igual de altos que los demás campos |

Mirar en el código:

- `frontend/src/components/reports/salesReport/SalesReport.jsx`: el estado del rango y `renderReport`.
- `frontend/src/components/reports/reportRangeForm/ReportRangeForm.jsx`: el `Form` con `required` y los `FilterChip`.

## Notas

- **Sin validar dos veces** (devolución de los profesores): `validateRange` (desde posterior a hasta, más de 366 días) e `isReasonableDate` (año mínimo) repetían lo que ya valida `ReportService` en el back. Se borraron: las fechas son `required` y, si el back rechaza el rango, su mensaje sale en el `ErrorState`. "Reintentar" no aparece ante un 400, porque repetir el mismo pedido daría el mismo error.
- `ReportsPage` no tiene estado: cada sección guarda el suyo y hace su pedido. La fecha de "hoy" se calcula en cada render, no se guarda en un estado ([[FIN-01]]).
- "Funciones del …" ahora usa la fecha que devuelve el back (`report.date`), igual que ventas usa `from` y `to`.
- El `.form-select` propio de `index.css` pisaba el de Bootstrap en toda la app: con [[PAG-05]] se vio que dejaba cada `Form.Select` más alto que un `Form.Control`. Con estos formularios pasados a `Form` ya nadie usaba las clases de formularios hechos a mano, así que se borró la sección entera.
- La barra de ocupación se ve clara sobre la tabla oscura, porque el `ProgressBar` no está dentro de un `data-bs-theme="dark"`. Se arregla con el tema oscuro global de [[GEN-06]].
- `components/Reports/` se vació entera, como `Billboard/` y `Purchases/`.
- Esta rama sale de la de [[PAG-05]] (#49), que sale de [[PAG-03]] (#48) y de [[PAG-02]] (#47): tocan las mismas notas del vault y `index.css`.
- PR: [#50](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/50)
