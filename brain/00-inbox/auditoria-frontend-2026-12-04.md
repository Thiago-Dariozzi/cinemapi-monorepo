---
tipo: auditoria
descripcion: Auditoría final de frontend/src contra la cátedra y los ADR, hecha en CIE-04 con /auditar-frontend.
actualizado: 2026-12-04
---

# Auditoría del front — 2026-12-04

Hecha en [[CIE-04]], con la skill `/auditar-frontend` sobre todo `frontend/src/`, contra [[catedra-frontend]] (§1, §3 a §8 y §13), los ADR del front y [[react-oficial]].

## Línea de base

- Antes de corregir: `npm run lint` sin errores, `npm run build` bien y `npm run test` 262/262.
- Después: lint y build bien, 270/270.

## Qué se buscó (con `grep` en todo `src/`)

| Regla | Resultado |
|---|---|
| Class components, `function`, TypeScript (§1, §13) | Nada |
| Carpetas en PascalCase o fuera de su área (§3, [[0017-front-un-componente-por-carpeta-camelcase]]) | `pages/` y `components/Layout/` (hallazgos 1 y 2) |
| Comillas simples o 2 espacios (§4) | 5 archivos con comillas simples (hallazgo 5) |
| `key` con el índice (§5, §13) | Nada |
| `useEffect` sin dependencias o para un evento (§6, §13) | Nada: los 8 efectos traen datos o escuchan la sesión, todos con dependencias |
| `fetch` fuera de `src/api/` y URL con valor por defecto ([[0010-front-capa-api-separada]]) | Nada |
| `alert`, `window.confirm`, `console.*` ([[0015-front-notificaciones-toastify-y-confirm-modal]]) | Nada |
| `style={{`, emojis como íconos, `<input>` / `<button>` / `<select>` / `<form>` a mano ([[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]], [[0016-front-ui-con-react-bootstrap]]) | El emoji de Perfil (hallazgo 3) y el `<button>` de "Cerrar sesión" (hallazgo 4) |
| `window.location`, rutas privadas sin `Outlet`, ruta `*` sin `PageNotFound` (§7, [[0014-front-auth-con-context-y-jwt-decode]]) | Nada |
| Comentarios en español | Nada (quedan 2 comentarios en inglés en `AuthContextProvider`) |
| Inputs sin label, imágenes sin `alt` | Nada: todos los `Form.Control` tienen `controlId` o `htmlFor`, y las imágenes `alt` |
| Funciones flecha en el JSX (§4) | 2 en `PublicLayout` (hallazgo 6) y 1 dentro de un `map` en `ExternalMovieSearch` (hallazgo 8) |
| Estado que no cambia (devolución de los profesores) | Nada: los dos `useState(() => ...)` (rango y día de los reportes) se cambian con el formulario |

## Hallazgos

| # | Severidad | Archivo:línea | Regla (fuente) | Problema | Corrección | ¿Cambia lo visible? | Tarea |
|---|---|---|---|---|---|---|---|
| 1 | Alta | `src/pages/MyPurchases.jsx`, `src/pages/Profile.jsx` | §3, ADR-0017 | Pantallas fuera de un área de `components/` | `purchases/myPurchases/` y `auth/profile/` | No | [[CIE-04]] (corregido) |
| 2 | Alta | `src/components/Layout/` | §3, ADR-0017 | Carpeta en PascalCase con tres componentes | `layout/appLayout/`, `layout/publicLayout/`, `layout/sidebar/` | No | [[CIE-04]] (corregido) |
| 3 | Alta | `src/pages/Profile.jsx:27` | §2, ADR-0016 | Emoji como ícono en el título ("👤") | Ícono `PersonCircle`, el mismo del menú | Sí (ícono) | [[CIE-04]] (corregido) |
| 4 | Alta | `src/components/Layout/Sidebar.jsx:59` | §4, ADR-0016 | `<button>` a mano con CSS propio | `Button variant="outline-danger" size="sm"` | Apenas (mismo color) | [[CIE-04]] (corregido) |
| 5 | Baja | `PurchaseTotals.jsx`, `useSeatSelection.js`, `test/setup.js`, `SeatMap.test.jsx`, `PurchaseSummary.test.jsx` | §4 | Comillas simples | Comillas dobles | No | [[CIE-04]] (corregido) |
| 6 | Baja | `src/components/Layout/PublicLayout.jsx:44,49` | §4 | `onClick={() => setExpanded(false)}` en el JSX | `handleCollapse` | No | [[CIE-04]] (corregido) |
| 7 | Media | `src/pages/MyPurchases.jsx:13-14` | §6, ADR-0015 | Carga y error con `<p>` y CSS propio; el error no ofrecía reintentar | `LoadingState`, `ErrorState` con "Reintentar" y `EmptyState` | Sí (estados como en las demás pantallas) | [[CIE-04]] (corregido) |
| 8 | Baja | `src/components/catalog/externalMovieSearch/ExternalMovieSearch.jsx:84` | §4 | `onClick={() => handleSelect(movie.externalId)}` dentro de un `map` | Un componente por resultado con su `handleClick`, como `SeatButton` | No | [[REV-09]] |
| 9 | Baja | `src/components/layout/sidebar/Sidebar.jsx:34` | Devolución de los profesores (código de más) | `if (!user) return null;`: `AppLayout` solo se monta dentro de `Protected`, que ya exige sesión | Evaluar si se borra | No | [[REV-08]] |

## Lo que queda en `index.css` a propósito

El mapa de butacas (`.seat*`, `.seat-map__*`), el menú lateral fijo que en el celular pasa arriba (`.sidebar*`), los links de la barra pública en dorado (`.public-nav .nav-link`, `.public-nav__cta`), los tamaños de los afiches, el tema oscuro del `react-datepicker` y el ancho de los formularios. Bootstrap no trae nada equivalente ([[0016-front-ui-con-react-bootstrap]], [[CIE-03]]).
