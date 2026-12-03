---
id: PAG-07
titulo: "Layouts sin lazy ni clase, con íconos de react-bootstrap-icons"
epica: PAG
tipo: refactor
estado: en revision
depende_de: [AUT-04, BAS-04]
orden: 35
archivos: ["frontend/src/components/Layout/*", "frontend/src/components/common/RouteErrorBoundary.jsx", "frontend/src/App.jsx", "frontend/src/auth/roles.js"]
actualizado: 2026-12-03
---

# PAG-07 — Layouts sin lazy ni clase, con íconos de react-bootstrap-icons

Épica: [[PAG]]

## Descripción

Sacar `React.lazy`, `LazyOutlet` y `RouteErrorBoundary` (clase) ([[0018-front-sin-lazy-ni-error-boundary-de-clase]]); íconos de `react-bootstrap-icons` en lugar de emojis; `<main>` una sola vez.

## Criterios de aceptación

- [x] Ningún class component en el proyecto.
- [x] `react-bootstrap-icons` instalado (previa confirmación) y usado en el Sidebar y la Navbar.
- [x] Etiquetas de rol en español (`ROLE_LABELS`: "Superadministrador", "Administrador", "Cliente").
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Layout/*`
- `frontend/src/components/common/RouteErrorBoundary.jsx`
- `frontend/src/App.jsx`
- `frontend/src/auth/roles.js`

## Reglas

- [[catedra-frontend]] §1, §2, §13
- [[0018-front-sin-lazy-ni-error-boundary-de-clase]]

## Depende de

- [[AUT-04]]
- [[BAS-04]]

## Cómo revisar

**Notas leídas:** [[PAG-07]], [[BAS-04]], [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[0018-front-sin-lazy-ni-error-boundary-de-clase]], [[0016-front-ui-con-react-bootstrap]], [[catedra-frontend]] §1, §2, §7 y §13, [[react-oficial]], [[como-revisar]], [[frontend]], [[testing-frontend]], [[stack]], [[pantallas-por-rol]] y las del hook ([[README]], [[indice-decisiones]], [[preguntas-abiertas]]).

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde: 79 tests (antes eran 77). Los 2 nuevos son de `PageNotFound`.
- El build ya no parte la app: queda un solo archivo de JS de unos 597 kB (172 kB comprimido), como preveía [[0018-front-sin-lazy-ni-error-boundary-de-clase]]. Para que Vite no avise de más, el límite del aviso subió a 700 kB en `vite.config.js`.
- Contra la API real, con SQL Server de Linux y Playwright, sin errores en la consola:
  - `/no-existe` sin sesión muestra "¡Oops! La página solicitada no fue encontrada", y "Volver al inicio" va a `/cartelera`. Con admin, `/admin/no-existe` vuelve a `/admin/peliculas`, y `/` sigue llevando al panel;
  - la marca de la navbar y del sidebar, y los 8 links del sidebar del admin, tienen su ícono de `react-bootstrap-icons`. El rol dice "Administrador";
  - películas, géneros, salas, ventas, reportes, clientes y perfil abren bien sin `lazy`, con un solo `<main>` en cada pantalla.
- **No verificado:** el sidebar del SuperAdmin (sus 2 links extra usan los mismos íconos y el mismo código).

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/no-existe` | Abrirla sin sesión y tocar "Volver al inicio" | El aviso "¡Oops!…" y después la cartelera |
| 2 | `/login` | Entrar como admin | Sidebar con íconos (no emojis) y el rol "Administrador" |
| 3 | El sidebar | Pasar por Ventas, Reportes y Clientes | Cada pantalla abre sin "Cargando..." intermedio ni errores |

Mirar en el código:

- `frontend/src/App.jsx`: imports normales, sin `lazy`, y `path="*"` con `PageNotFound`.
- `frontend/src/components/Layout/Sidebar.jsx`: los íconos en la lista de links.

## Notas

- [[BAS-04]] se hizo en el mismo PR (lo decidió Thiago el 2026-12-03), porque las dos tocan `App.jsx`.
- Se borraron `LazyOutlet.jsx` y `RouteErrorBoundary.jsx`. Los layouts usan `<Outlet />`, y `App.jsx` importa las pantallas normalmente. Así ya no queda ningún class component ni ningún `console.error`.
- **`<main>` una sola vez:**
  - `AppLayout` y `PublicLayout` tienen el `<main>`;
  - los 5 dashboards y `SalesPage`, que tenían otro `<main>` adentro, pasan a `<section>`, como `Profile`;
  - `Login` y `Register` conservan el suyo, porque no usan layout.
- Íconos: `Film` en la marca, y uno por link del sidebar. El emoji del pie de la cartelera se sacó. Los títulos de cada pantalla todavía tienen emojis: los cambian las tareas ENT y PAG de cada una (por ejemplo, [[ENT-01]]).
- `ROLE_LABELS` en español: "Superadministrador", "Administrador" y "Cliente".
- `LegacyMovieRedirect.jsx` ya se había borrado en [[FIN-01]]. Se sacó de esta nota, de [[pantallas-por-rol]] y de [[REV-08]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/23
