---
id: REV-10
titulo: "Revisar archivo por archivo: frontend: pantallas públicas, compras, reportes y raíz"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 78
archivos: ["frontend/src/components/billboard", "frontend/src/components/purchases", "frontend/src/components/reports", "frontend/src/pages", "frontend/src/App.jsx", "frontend/src/main.jsx", "frontend/src/index.css", "frontend/src/test", "frontend/index.html", "frontend/vite.config.js", "frontend/eslint.config.js", "frontend/package.json"]
actualizado: 2026-12-04
---

# REV-10 — Revisar archivo por archivo: frontend: pantallas públicas, compras, reportes y raíz

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `frontend/src/components/billboard, frontend/src/components/purchases, frontend/src/components/reports, frontend/src/pages, frontend/src/App.jsx, frontend/src/main.jsx, frontend/src/index.css, frontend/src/test, frontend/index.html, frontend/vite.config.js, frontend/eslint.config.js, frontend/package.json` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
- **Código de más:** estado de React que nadie actualiza, validaciones que ya hace el framework o el back, manejadores propios de algo que ya viene (errores, 404), abstracciones con un solo uso, código muerto.
- **Errores:** casos borde, `null`, async sin `await`, errores tragados (`console.error` sin aviso al usuario), fechas y zonas horarias.
- **Malas prácticas de la cátedra:** [[catedra-frontend]] §13 y [[catedra-backend]] §14 (qué evitar).
- **Estilo:** nombres, comentarios ([[0026-back-comentarios-puntuales-en-ingles]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]), duplicación.
- **Tests:** que el comportamiento del archivo esté cubierto.

## Criterios de aceptación

- [ ] Cada archivo de la lista revisado y tildado.
- [ ] Hallazgos corregidos o anotados como tareas `fix`.
- [ ] DoD de la carpeta en verde.

### Archivos a revisar

- [ ] `frontend/eslint.config.js`
- [ ] `frontend/index.html`
- [ ] `frontend/package.json`
- [ ] `frontend/src/App.jsx`
- [ ] `frontend/src/components/billboard/billboardFilters/BillboardFilters.jsx`
- [ ] `frontend/src/components/billboard/billboardPage/BillboardPage.jsx`
- [ ] `frontend/src/components/billboard/billboardPage/BillboardPage.test.jsx`
- [ ] `frontend/src/components/billboard/filterChip/FilterChip.jsx`
- [ ] `frontend/src/components/billboard/movieDetailPage/MovieDetailPage.jsx`
- [ ] `frontend/src/components/billboard/movieDetailPage/MovieDetailPage.test.jsx`
- [ ] `frontend/src/components/billboard/moviePoster/MoviePoster.jsx`
- [ ] `frontend/src/components/billboard/moviePoster/MoviePoster.test.jsx`
- [ ] `frontend/src/components/billboard/posterCard/PosterCard.jsx`
- [ ] `frontend/src/components/billboard/movieSchedule/MovieSchedule.jsx`
- [ ] `frontend/src/components/billboard/showtimeSchedule/ShowtimeSchedule.jsx`
- [ ] `frontend/src/components/billboard/showtimeSlot/ShowtimeSlot.jsx`
- [ ] `frontend/src/components/billboard/showtimeSlot/ShowtimeSlot.helpers.js`
- [ ] `frontend/src/components/billboard/showtimeSlot/ShowtimeSlot.helpers.test.js`
- [ ] `frontend/src/components/purchases/purchaseCard/PurchaseCard.jsx`
- [ ] `frontend/src/components/purchases/purchaseCard/PurchaseCard.test.jsx`
- [ ] `frontend/src/components/purchases/purchaseList/PurchaseList.jsx`
- [ ] `frontend/src/components/purchases/purchasePage/PurchasePage.jsx`
- [ ] `frontend/src/components/purchases/purchasePage/PurchasePage.test.jsx`
- [ ] `frontend/src/components/purchases/purchaseSummary/PurchaseSummary.jsx`
- [ ] `frontend/src/components/purchases/purchaseSummary/PurchaseSummary.helpers.js`
- [ ] `frontend/src/components/purchases/purchaseSummary/PurchaseSummary.helpers.test.js`
- [ ] `frontend/src/components/purchases/purchaseSummary/PurchaseSummary.test.jsx`
- [ ] `frontend/src/components/purchases/purchaseTotals/PurchaseTotals.jsx`
- [ ] `frontend/src/components/purchases/purchaseView/PurchaseView.jsx`
- [ ] `frontend/src/components/purchases/salesFilters/SalesFilters.jsx`
- [ ] `frontend/src/components/purchases/salesFilters/SalesFilters.data.js`
- [ ] `frontend/src/components/purchases/salesPage/SalesPage.jsx`
- [ ] `frontend/src/components/purchases/salesPage/SalesPage.data.js`
- [ ] `frontend/src/components/purchases/salesPage/SalesPage.helpers.js`
- [ ] `frontend/src/components/purchases/salesPage/SalesPage.helpers.test.js`
- [ ] `frontend/src/components/purchases/salesPage/SalesPage.test.jsx`
- [ ] `frontend/src/components/purchases/seatButton/SeatButton.jsx`
- [ ] `frontend/src/components/purchases/seatMap/SeatMap.jsx`
- [ ] `frontend/src/components/purchases/seatMap/SeatMap.test.jsx`
- [ ] `frontend/src/components/reports/movieSalesTable/MovieSalesTable.jsx`
- [ ] `frontend/src/components/reports/occupancyDateForm/OccupancyDateForm.jsx`
- [ ] `frontend/src/components/reports/occupancyReport/OccupancyReport.jsx`
- [ ] `frontend/src/components/reports/occupancyTable/OccupancyTable.jsx`
- [ ] `frontend/src/components/reports/occupancyTable/OccupancyTable.helpers.js`
- [ ] `frontend/src/components/reports/occupancyTable/OccupancyTable.helpers.test.js`
- [ ] `frontend/src/components/reports/reportRangeForm/ReportRangeForm.jsx`
- [ ] `frontend/src/components/reports/reportsPage/ReportsPage.jsx`
- [ ] `frontend/src/components/reports/reportsPage/ReportsPage.test.jsx`
- [ ] `frontend/src/components/reports/salesReport/SalesReport.jsx`
- [ ] `frontend/src/components/reports/salesReport/SalesReport.helpers.js`
- [ ] `frontend/src/components/reports/salesReport/SalesReport.helpers.test.js`
- [ ] `frontend/src/components/reports/summaryCards/SummaryCards.jsx`
- [ ] `frontend/src/index.css`
- [ ] `frontend/src/main.jsx`
- [ ] `frontend/src/pages/MyPurchases.jsx`
- [ ] `frontend/src/pages/Profile.jsx`
- [ ] `frontend/src/test/setup.js`
- [ ] `frontend/vite.config.js`

## Archivos

- `frontend/src/components/billboard`
- `frontend/src/components/purchases`
- `frontend/src/components/reports`
- `frontend/src/pages`
- `frontend/src/App.jsx`
- `frontend/src/main.jsx`
- `frontend/src/index.css`
- `frontend/src/test`
- `frontend/index.html`
- `frontend/vite.config.js`
- `frontend/eslint.config.js`
- `frontend/package.json`

## Reglas

- [[catedra-frontend]]
- [[catedra-backend]]
- [[react-oficial]]
- [[dotnet-oficial]]

## Depende de

- [[FIN-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La lista se generó el 2026-12-02 con `git ls-files`. Antes de empezar, regenerarla: la épica [[FIN]] cambia archivos.
- Bloqueada hasta cerrar la entrega final ([[FIN-06]]).
- PR:
