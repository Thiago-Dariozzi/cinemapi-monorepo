---
id: PAG-03
titulo: "Compra según la cátedra"
epica: PAG
tipo: refactor
estado: en revision
depende_de: [AUT-04, BAS-02]
orden: 31
archivos: ["frontend/src/components/purchases/purchasePage/PurchasePage.jsx", "frontend/src/components/purchases/purchaseView/PurchaseView.jsx", "frontend/src/components/purchases/seatMap/SeatMap.jsx", "frontend/src/components/purchases/seatButton/SeatButton.jsx", "frontend/src/components/purchases/purchaseSummary/PurchaseSummary.jsx", "frontend/src/hooks/useSeatSelection.js"]
actualizado: 2026-12-04
---

# PAG-03 — Compra según la cátedra

Épica: [[PAG]]

## Descripción

`PurchasePage` define `PurchaseView` en el mismo archivo; los errores se muestran con `<p>`.

## Criterios de aceptación

- [x] `PurchaseView` en su carpeta; errores con toast (el 409 sigue recargando el mapa). Los avisos que no son un error de una acción (función fuera de venta, cargo que no cargó) van en un `Alert`, y si el mapa no carga, `ErrorState` con "Reintentar".
- [x] Los tests de `SeatMap` y `PurchaseSummary` siguen pasando (se mudan con sus componentes).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `pages/PurchasePage.jsx` (movido) → `frontend/src/components/purchases/purchasePage/PurchasePage.jsx` (+ test): solo lee `showtimeId`
- `frontend/src/components/purchases/purchaseView/PurchaseView.jsx` (nuevo: estaba adentro de `PurchasePage`)
- `components/Purchases/SeatMap.jsx` (movido) → `frontend/src/components/purchases/seatMap/SeatMap.jsx` (+ test), con una `Card`
- `frontend/src/components/purchases/seatButton/SeatButton.jsx` (nuevo: cada butaca, con su `handleClick`)
- `components/Purchases/PurchaseSummary.jsx` (movido) → `frontend/src/components/purchases/purchaseSummary/PurchaseSummary.jsx` (+ test, `PurchaseSummary.helpers.js` y su test), con `Card` y `Button`
- `frontend/src/hooks/useSeatSelection.js`: se borra `clear`, que nadie usaba
- Solo se mudan, sin cambios: `PurchaseCard` (+ test), `PurchaseList`, `PurchaseTotals` y `SalesFilters`, a `components/purchases/<componente>/` (ver Notas)
- `frontend/src/App.jsx`, `frontend/src/pages/MyPurchases.jsx` y `frontend/src/pages/SalesPage.jsx`: los imports nuevos
- `frontend/src/index.css`: se borran `.back-link`, `.showtime-day*` y `.showtime-option*` (ya no los usaba nadie), `.purchase-layout`, `.seat-map`, `.seat-map__rows`, `.seat-map__legend` y `.purchase-summary*`; `.seat-map__screen`, `.seat-map__row` y `.seat-map__row-label` quedan con lo que Bootstrap no resuelve

## Reglas

- [[catedra-frontend]] §3, §6
- [[reglas-de-compra]]

## Depende de

- [[AUT-04]]
- [[BAS-02]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/PAG-03.md`
- `brain/08-backlog/tareas/PAG-05.md` (`SalesFilters`, que se muda acá)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/02-dominio/reglas-de-compra.md` (máximo 10 butacas, 409 por butaca vendida, cargo vigente)
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/contrato-api.md` (`GET /showtime/{id}/seats` → `SeatMapResponse`, `POST /purchase`)
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §6)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 231/231 (10 nuevos: `PurchasePage` con 6 casos contra un `fetch` falso y `PurchaseSummary.helpers` con 4; los de `SeatMap`, `PurchaseSummary` y `PurchaseCard` se mudaron con sus componentes y siguen pasando).
- Con Playwright contra la API real, como cliente, en `/panel/funciones/<id>/comprar` (1280 px y 390 px):
  - título con el ícono `TicketPerforated` (sin emoji), fecha, hora y sala, y "Volver a las funciones" a la ficha de la película;
  - con I1 e I2 elegidas, el resumen muestra "2 butacas: I1, I2", subtotal, "Cargo por servicio (10 %)" y total;
  - otra sesión compra I2 por la API; al confirmar sale el toast del back ("La butaca I2 ya está vendida. Elegí otra."), el mapa se recarga con I2 ocupada y deshabilitada y el resumen queda con I1;
  - con I1 e I3 se confirma: toast "¡Compra confirmada!…" y pasa a Mis entradas;
  - en el celular el mapa se desplaza dentro de su card y no hay scroll horizontal en la página. En la consola, solo el 409 que se provocó a propósito.
  - Las compras de prueba se cancelaron por la API (200): quedó todo como estaba.
- No verificado en el navegador: la función fuera de venta, el cargo que no carga y el error del mapa; los cubren los tests.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Ficha de una película → "Comprar" (como cliente) | Elegir dos butacas | Se marcan en amarillo y el resumen muestra las butacas, el subtotal, el cargo y el total; el título lleva un ícono, sin emoji |
| 2 | Otra pestaña con el mismo cliente | Comprar una de esas dos butacas y volver a la primera pestaña a confirmar | Toast con el mensaje del back; el mapa se recarga con esa butaca ocupada y la otra sigue elegida |
| 3 | La misma pantalla | Confirmar con butacas libres | Toast "¡Compra confirmada!…" y pasa a Mis entradas (después se puede cancelar desde ahí) |

Mirar en el código:

- `frontend/src/components/purchases/purchaseView/PurchaseView.jsx`: `handleConfirm` con el toast y la recarga ante un 409.
- `frontend/src/components/purchases/seatMap/SeatMap.jsx` y `seatButton/SeatButton.jsx`: el mapa con un componente por butaca.

## Notas

- El área es `components/purchases/`, como dice [[frontend]]. Como con `Billboard/` en [[PAG-01]], la carpeta vieja `components/Purchases/` se vació entera: `PurchaseCard`, `PurchaseList` y `PurchaseTotals` ([[PAG-04]], ya hecha) y `SalesFilters` ([[PAG-05]]) solo se mudaron, para no tener `Purchases/` y `purchases/` juntas (en Windows y macOS serían la misma carpeta).
- `PurchasePage` sigue montando `PurchaseView` con `key={showtimeId}`: si cambia la función, la selección arranca de cero sin un efecto que la limpie ([[react-oficial]], "resetear el estado con una key").
- `SeatButton` recibe `onToggle` y arma su `handleClick`: así las butacas del `map` no llevan una función flecha en el JSX.
- El porcentaje del cargo en el resumen sale con coma decimal ("7,5 %"); antes salía "7.5 %".
- Si la recarga del mapa después de un 409 falla, el mapa viejo queda a la vista con un `ErrorState` y "Reintentar" arriba.
- `PurchaseTotals` sigue con su CSS (`.purchase-totals`), porque también lo usa `PurchaseCard`.
- Esta rama sale de la de [[PAG-02]] (#47, todavía en revisión) porque tocan las mismas notas del vault.
- PR: [#48](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/48)
