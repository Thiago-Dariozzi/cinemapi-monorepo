---
tipo: producto
descripcion: Rutas del front web, qué rol las ve, qué componente las resuelve hoy y qué tarea del backlog las corrige.
actualizado: 2026-12-04
---

# Pantallas por rol

Estado al 2026-11-30 (commit de la entrega + correcciones de noviembre). Los componentes van a cambiar de carpeta según [[0017-front-un-componente-por-carpeta-camelcase]]: la columna "Hoy" muestra dónde están ahora.

| Ruta | Quién | Hoy | Layout | Tarea |
|---|---|---|---|---|
| `/login` | Visitante | `components/auth/login/Login.jsx` | `AuthContainer` | [[AUT-03]] |
| `/registro` | Visitante | `components/auth/register/Register.jsx` | `AuthContainer` | [[AUT-03]] |
| `/cartelera` | Todos | `components/billboard/billboardPage/BillboardPage.jsx` (filtros `?genero=&fecha=` en la URL) | `PublicLayout` | [[PAG-01]] |
| `/cartelera/:movieId` | Todos | `components/billboard/movieDetailPage/MovieDetailPage.jsx` (horarios por día; `?dia=`) | `PublicLayout` | [[PAG-02]] |
| `/panel/funciones/:showtimeId/comprar` | Client | `components/purchases/purchasePage/PurchasePage.jsx` → `purchaseView/` (`SeatMap` + `PurchaseSummary`) | `PublicLayout` | [[PAG-03]] |
| `/panel/mis-entradas` | Client | `components/purchases/myPurchases/MyPurchases.jsx` | `PublicLayout` | [[PAG-04]], [[CIE-04]] |
| `/panel/perfil` | Client | `components/auth/profile/Profile.jsx` | `PublicLayout` | [[AUT-04]], [[CIE-04]] |
| `/admin/peliculas` | Staff | `components/catalog/movieDashboard/MovieDashboard.jsx` + `catalog/movieShowtimes/MovieShowtimes.jsx` | `AppLayout` | [[ENT-05]], [[ENT-06]] |
| `/admin/generos` | Staff | `components/catalog/genreDashboard/GenreDashboard.jsx` | `AppLayout` | [[ENT-01]] |
| `/admin/salas` | Staff | `components/catalog/screenDashboard/ScreenDashboard.jsx` | `AppLayout` | [[ENT-02]] |
| `/admin/ventas` | Staff | `components/purchases/salesPage/SalesPage.jsx` | `AppLayout` | [[PAG-05]] |
| `/admin/reportes` | Staff | `components/reports/reportsPage/ReportsPage.jsx` | `AppLayout` | [[PAG-06]] |
| `/admin/clientes` | Staff | `components/catalog/userDashboard/UserDashboard.jsx` (`role=Client`) | `AppLayout` | [[ENT-04]] |
| `/admin/administradores` | SuperAdmin | `components/catalog/userDashboard/UserDashboard.jsx` (`role=Admin`) | `AppLayout` | [[ENT-04]] |
| `/admin/cargos` | SuperAdmin | `components/catalog/feeDashboard/FeeDashboard.jsx` | `AppLayout` | [[ENT-03]] |
| `/admin/perfil` | Staff | `components/auth/profile/Profile.jsx` | `AppLayout` | [[AUT-04]], [[CIE-04]] |
| `/` | Todos | `HomeRedirect` en `App.jsx` (cartelera, o el panel según el rol) | — | — |
| `*` | Todos | `components/ui/pageNotFound/PageNotFound.jsx` (botón "Volver al inicio" según el rol) | — | [[BAS-04]] |

## Flujo de compra

`/cartelera` → `/cartelera/:movieId` → "Comprar":
- Sin sesión: va a `/login` con `state.from` y después vuelve a la película.
- Con sesión de cliente: va a `/panel/funciones/:showtimeId/comprar` y, al confirmar, a `/panel/mis-entradas`.

## Mobile

Hoy hay una sola pantalla de login (falsa). El objetivo según [[catedra-frontend]] §10 es tener pestañas inferiores; cuáles pantallas exactamente está [A DEFINIR] (ver [[preguntas-abiertas]] y [[MOB-02]]).
