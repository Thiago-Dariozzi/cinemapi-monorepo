---
id: PAG-05
titulo: "Ventas según la cátedra"
epica: PAG
tipo: refactor
estado: en revision
depende_de: [GEN-01, PAG-04]
orden: 33
archivos: ["frontend/src/components/purchases/salesPage/SalesPage.jsx", "frontend/src/components/purchases/salesFilters/SalesFilters.jsx"]
actualizado: 2026-12-04
---

# PAG-05 — Ventas según la cátedra

Épica: [[PAG]]

## Descripción

`SalesFilters` arma un formulario a mano y `SalesPage` usa `<main>` anidado.

## Criterios de aceptación

- [x] Filtros con `Form` / `Row` / `Col` de react-bootstrap: `Form.Group controlId`, `Form.Label`, `Form.Select` y `Form.Control type="date"` dentro de una `Card`, y "Limpiar filtros" es un `Button`.
- [x] `<section>` en lugar de `<main>`. Ya lo había hecho [[PAG-07]]; acá la pantalla además usa `LoadingState`, `ErrorState` con "Reintentar" y `EmptyState`, y el título lleva el ícono `CashCoin` del menú en lugar del emoji.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `pages/SalesPage.jsx` (movido) → `frontend/src/components/purchases/salesPage/SalesPage.jsx` (+ test), con `SalesPage.data.js` (filtros vacíos) y `SalesPage.helpers.js` (`describeSales`, + test)
- `frontend/src/components/purchases/salesFilters/SalesFilters.jsx`, con `SalesFilters.data.js` (las opciones de estado)
- `frontend/src/App.jsx`: el import nuevo
- `frontend/src/index.css`: se borran `.sales-filters__grid`, `.sales-summary`, `.btn--cancel` y `.btn-group`, que ya no usa nadie

## Reglas

- [[catedra-frontend]] §4

## Depende de

- [[GEN-01]]
- [[PAG-04]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/PAG-05.md`
- `brain/08-backlog/tareas/PAG-04.md` (`PurchaseCard` y la cancelación, que la pantalla reusa)
- `brain/08-backlog/tareas/PAG-06.md` (los formularios de Reportes, que todavía usan `.form-select` a mano)
- `brain/08-backlog/tareas/PAG-07.md` (el `<main>` que ya había pasado a `<section>`)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§4)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 237/237 (6 nuevos: `SalesPage` con 4 casos contra un `fetch` falso y `describeSales` con 2).
- Con Playwright contra la API real, como Admin, en `/admin/ventas` (1280 px y 390 px):
  - título con el ícono `CashCoin` (sin emoji) y el resumen "65 compras · 143 entradas vendidas · Recaudado: $ 2.387,49" con una tarjeta por compra;
  - "Función" está deshabilitada sin película; al elegir una película se filtran las ventas y aparecen sus funciones ("mar, 08 dic · 03:00 p. m."), y al elegir una función se vuelve a filtrar;
  - se canceló desde Ventas una compra de prueba (creada por la API como cliente): `ConfirmModal`, toast "Compra cancelada…" y el resumen pasa a 0 entradas;
  - "Canceladas" y una fecha "desde" en 2099 dan "No hay ventas con esos filtros."; "Limpiar filtros" vacía todos los campos y vuelve a mostrar todas;
  - en el celular no hay scroll horizontal. Sin errores en la consola.
- No verificado en el navegador: el error al cargar las ventas; lo cubre el test.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/ventas` (como Admin) | Mirar la pantalla | Título con ícono, sin emoji; filtros en una card, en dos filas; resumen y tarjetas de las compras con el cliente |
| 2 | La misma pantalla | Elegir una película, después una función y "Canceladas" | Cada cambio filtra las ventas; "Función" se habilita solo con una película |
| 3 | La misma pantalla | "Limpiar filtros" | Todos los campos vuelven a "Todas" o vacíos y aparecen todas las ventas |

Mirar en el código:

- `frontend/src/components/purchases/salesFilters/SalesFilters.jsx`: el `Form` con un solo `handleChange` que usa el `name` de cada control.
- `frontend/src/components/purchases/salesPage/SalesPage.jsx`: `renderSales` con los estados de carga, error y vacío.

## Notas

- La pantalla se mudó de `pages/` a `components/purchases/salesPage/`, como las demás de [[PAG-01]] a [[PAG-03]].
- El formulario de filtros no tiene `onSubmit`: los filtros se aplican al cambiar cada campo y, sin botón de envío y con más de un campo, el navegador no envía el formulario al apretar Enter.
- La etiqueta de cada función usa `formatShowtime` de `utils/`, la misma que las tarjetas de compra; se borró la función propia que tenía el filtro.
- El resumen ahora usa el singular: "1 compra · 1 entrada vendida" (antes decía "1 entradas vendidas").
- Si fallan las ventas se ve el `ErrorState` con "Reintentar" en lugar del resumen en cero.
- `.form-select` de `index.css` pisa el de Bootstrap y deja cada `Form.Select` más alto que un `Form.Control`. Lo siguen usando a mano los formularios de Reportes, así que no se borró acá: los selects van en la primera fila y las fechas en la segunda para que queden parejos, y el borrado queda anotado en [[PAG-06]].
- Esta rama sale de la de [[PAG-03]] (#48, todavía en revisión), que a su vez sale de la de [[PAG-02]] (#47): tocan las mismas notas del vault y `SalesFilters`, que mudó PAG-03.
- PR: [#49](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/49)
