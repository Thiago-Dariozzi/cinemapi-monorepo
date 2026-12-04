---
id: CIE-02
titulo: "utils y helpers revisados"
epica: CIE
tipo: refactor
estado: en revision
depende_de: [PAG-06]
orden: 37
archivos: ["frontend/src/utils/dates.js", "frontend/src/utils/money.js", "frontend/src/components/catalog/showtimeForm/ShowtimeForm.helpers.js"]
actualizado: 2026-12-04
---

# CIE-02 — utils y helpers revisados

Épica: [[CIE]]

## Descripción

Revisar `dates`, `money`, `seats` y `formatShowtime`: funciones puras, nombres en inglés y duplicados (`MovieFunctionsPanel` tenía su propio `pad` / `toDateOnlyString`).

## Criterios de aceptación

- [x] Sin funciones de fecha duplicadas: `formatShowtime` pasa a `utils/dates.js`, y `ShowtimeForm.helpers` y `SalesReport.helpers` usan `startOfDay`, `toDateKey`, `toLocalIsoString` y `addDays` de ahí en lugar de tener los suyos.
- [x] Tests de `money` y `dates` (y de `seats`, que tampoco tenía).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/utils/dates.js`: suma `formatShowtime`; `startOfDay`, `addDays`, `toDateKey` y `toLocalIsoString` son las únicas versiones; se borra `isDateKey` (no lo usaba nadie) y los resguardos ante una fecha inválida (+ `dates.test.js`, nuevo)
- `frontend/src/utils/formatShowtime.js`: se borra (pasó a `dates.js`)
- `frontend/src/utils/money.js`: solo comillas dobles (+ `money.test.js`, nuevo)
- `frontend/src/utils/seats.test.js` (nuevo)
- `frontend/src/components/catalog/showtimeForm/ShowtimeForm.helpers.js` (+ test) y `ShowtimeForm.jsx`: se borran `pad`, `startOfDay`, `startOfToday`, `toDateOnlyString` y `toLocalIsoString` propios
- `frontend/src/components/reports/salesReport/SalesReport.helpers.js`: se borra su `addDays`
- `frontend/src/components/billboard/movieDetailPage/MovieDetailPage.jsx`: el estreno se muestra siempre
- `ShowtimeList.jsx`, `PurchaseCard.jsx`, `PurchaseView.jsx` y `SalesFilters.jsx`: el import de `formatShowtime` desde `utils/dates`

## Reglas

- [[catedra-frontend]] §3

## Depende de

- [[PAG-06]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/CIE-02.md`
- `brain/08-backlog/tareas/REV-07.md` (la lista de `utils/`)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/contrato-api.md` (`MovieResponse.ReleaseDate`, que nunca viene vacío)
- `brain/05-catedra/catedra-frontend.md` (§3)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 262/262 (15 nuevos: `dates` con 8 casos, `money` con 4 y `seats` con 3). Los de `ShowtimeForm.helpers`, `MovieShowtimes`, `SalesPage` y `ReportsPage`, que usan estas funciones, siguen pasando.
- Con Playwright contra la API real (1280 px), las pantallas que usan las fechas:
  - cartelera: chips "Hoy 4 dic", "Mañana 5 dic", "Dom 6 dic"…; ficha: "Estreno: 1 de diciembre de 2026";
  - Mis entradas (cliente): "lun, 07 dic · 06:00 p. m." y "Comprada el sáb, 21 nov · 07:16 p. m.";
  - Películas (Admin) → "Ver funciones": "Sala 17 · mié, 09 dic · 07:00 p. m."; en "Agregar función", al elegir sala y una fecha a 3 días se pide la ocupación de ese día ("Sala libre ese día."), y el selector no deja elegir ayer (`minDate`, igual que antes);
  - Ventas: las funciones del filtro como "mié, 09 dic · 07:00 p. m."; Reportes: "Mes anterior" da del 2026-11-01 al 2026-11-30.
  - Sin errores en la consola.
- No verificado en el navegador: crear una función (no cambió el armado del `POST`; lo cubre el test de `MovieShowtimes`).

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Cartelera → una película | Mirar los chips de días y la ficha | "Hoy", "Mañana" y los días siguientes; "Estreno:" con la fecha completa |
| 2 | Películas (como Admin) → "Ver funciones" → "Agregar función" | Elegir sala y fecha | Aparece la ocupación de la sala ese día; las funciones de la lista muestran día y hora |
| 3 | Mis entradas o Ventas | Mirar las tarjetas | Fecha y hora de la función ("lun, 07 dic · 06:00 p. m.") como antes |

Mirar en el código:

- `frontend/src/utils/dates.js`: todas las funciones de fecha en un solo lugar.
- `frontend/src/components/catalog/showtimeForm/ShowtimeForm.helpers.js`: solo las validaciones, sin funciones de fecha propias.

## Notas

- `MovieFunctionsPanel`, que nombra la descripción, ya no existe: sus `pad` y `toDateOnlyString` habían quedado en `ShowtimeForm.helpers.js` ([[ENT-06]]), y de ahí se sacaron.
- Se borró `isDateKey` de `dates.js`: nadie la usaba.
- `formatReleaseDate` y `formatShowtime` ya no devuelven `""` ante una fecha inválida: el back siempre manda `ReleaseDate` y `StartTime` ([[contrato-api]]), así que ese resguardo era código de más. Por lo mismo, la ficha muestra el estreno sin preguntar si hay fecha.
- `helpers/validations.js` se revisó y no cambia: todo se usa y la contraseña sigue a [[0020-contrasena-segura-en-back-y-front]].
- Esta rama salió de la de [[GEN-06]] (#51), encadenada con las de [[PAG-06]] (#50, la dependencia), [[PAG-05]], [[PAG-03]] y [[PAG-02]], porque tocan las mismas notas del vault y `SalesReport.helpers.js`. Se mergearon todas en `dev` antes de abrir este PR, y la rama trae `dev` actualizado.
- PR: [#52](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/52)
