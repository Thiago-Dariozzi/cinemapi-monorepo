---
id: GEN-06
titulo: "Tema oscuro de Bootstrap en toda la app"
epica: GEN
tipo: refactor
estado: en revision
depende_de: [GEN-01]
orden: 60
archivos: ["frontend/index.html", "frontend/src/components/"]
actualizado: 2026-12-04
---

# GEN-06 — Tema oscuro de Bootstrap en toda la app

Épica: [[GEN]]

## Descripción

Según [[0027-front-tema-oscuro-fijo-con-bootstrap]], el modo oscuro de Bootstrap va una sola vez en `<html data-bs-theme="dark">` y se saca de cada componente. Así también el `ConfirmModal`, que hoy se ve claro, queda oscuro.

## Criterios de aceptación

- [x] `frontend/index.html` con `data-bs-theme="dark"` en `<html>`.
- [x] Ningún componente repite `data-bs-theme`: se sacó de los 23 componentes que lo tenían (los de `ui/`, como `FieldInput`, `EntityForm`, `EntityCard` y `ErrorState`, y los de `auth/`, `catalog/`, `billboard/`, `purchases/` y `reports/`).
- [x] Revisado en el navegador: formularios, cards y `ConfirmModal` oscuros, y las pantallas sin migrar (Mis entradas, Perfil) siguen legibles.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/index.html`: `data-bs-theme="dark"` en `<html>`
- Se saca `data-bs-theme="dark"` de: `ui/` (`FieldInput`, `EntityForm`, `EntityCard`, `ErrorState`, `PageNotFound`), `auth/authContainer/AuthContainer.jsx`, `catalog/` (`ExternalMovieSearch`, `FeeDashboard`, `ShowtimeForm`, `UserSearch`), `billboard/` (`BillboardPage`, `BillboardFilters`, `PosterCard`, `MovieSchedule`, `ShowtimeSlot`), `purchases/` (`PurchaseView`, `SeatMap`, `PurchaseSummary`, `PurchaseCard`, `SalesFilters`) y `reports/` (`ReportRangeForm`, `OccupancyDateForm`, `SummaryCards`), todos en `frontend/src/components/`

## Reglas

- [[0027-front-tema-oscuro-fijo-con-bootstrap]]
- [[catedra-frontend]] §2

## Depende de

- [[GEN-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/GEN-06.md`
- `brain/08-backlog/tareas/GEN-01.md` (por qué cada campo tenía su `data-bs-theme`)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/03-decisiones/0027-front-tema-oscuro-fijo-con-bootstrap.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§2)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 247/247. Ningún test dependía de `data-bs-theme`, así que no hubo que tocarlos.
- `grep data-bs-theme frontend/src` no encuentra nada: queda solo el de `index.html`.
- Con Playwright contra la API real (1280 px):
  - `<html data-bs-theme="dark">`; la card del login y sus campos tienen fondo `rgb(33, 37, 41)` (el oscuro de Bootstrap);
  - el `ConfirmModal` de cancelar una compra (Mis entradas) y el de borrar un género tienen el mismo fondo oscuro (antes salía blanco); se cerraron con "Volver" y "Cancelar", sin cambiar nada;
  - la barra de ocupación de Reportes tiene fondo `rgb(52, 58, 64)`, oscuro (antes clara);
  - cartelera, ficha, Películas (buscador de TMDB y alta), Mis entradas y Perfil (sin migrar) se ven igual que antes y legibles. Sin errores en la consola.
- No verificado: el celular, porque el cambio no toca el layout.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos` (como Admin) | "Eliminar" en un género y después "Cancelar" | El modal es oscuro, no blanco |
| 2 | `/panel/mis-entradas` (como cliente) | "Cancelar compra" y después "Volver" | El modal también es oscuro |
| 3 | `/admin/reportes` | Mirar la tabla de ocupación | La barra de cada función tiene el fondo oscuro |

Mirar en el código:

- `frontend/index.html`: el único `data-bs-theme`.

## Notas

- El cambio es mecánico: en cada componente se borró solo el atributo `data-bs-theme="dark"`. El fondo de la página y los colores propios siguen en `index.css`, y se van pasando a Bootstrap pantalla por pantalla, como dice [[0027-front-tema-oscuro-fijo-con-bootstrap]].
- Quedan resueltos los pendientes que esperaban esta tarea: el modal claro de [[PAG-04]] y la barra de ocupación clara de [[PAG-06]].
- `frontend.md` suma la regla 9 (tema oscuro una sola vez) y pierde la fila de "Hoy → Objetivo" y la mención del buscador de Usuarios.
- Esta rama sale de la de [[PAG-06]] (#50), encadenada con #49, #48 y #47: varios de los componentes que se tocan acá los cambiaron esas tareas.
- PR: [#51](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/51)
