# CinemAPI — frontend

Front web del sistema de gestión de cines: cartelera pública, compra de entradas con mapa de butacas, área del cliente y panel del staff. React 19 + Vite, JavaScript, react-bootstrap. Consume la API de `../backend/`. Reglas y contexto: [`../brain/04-arquitectura/frontend.md`](../brain/04-arquitectura/frontend.md) y los apuntes de la cátedra en [`../brain/05-catedra/catedra-frontend.md`](../brain/05-catedra/catedra-frontend.md).

## Requisitos y arranque

- Node.js 20.19 o superior (lo pide Vite 8).
- La API corriendo en `http://localhost:5288` (ver el README de `CinemAPI`). La URL se configura en `.env.development` (`VITE_API_URL`).

```bash
npm install
npm run dev        # http://localhost:5173
```

Usuarios demo (solo con la API en Development): `admin@cinemapi.com` y `cliente@cinemapi.com`, con la contraseña configurada en `DemoUsers:Password`; el SuperAdmin es el de `SeedSuperAdmin:*`. Cualquiera puede registrarse como cliente desde `/registro`.

## Pantallas por rol

```mermaid
flowchart TD
    V[Visitante] --> C["/cartelera<br/>filtros por día y género"]
    C --> F["/cartelera/:movieId<br/>ficha y horarios"]
    F -- "Comprar sin sesión" --> L["/login<br/>vuelve a la película"]
    F -- "Comprar (cliente)" --> P["/panel/funciones/:id/comprar<br/>mapa de butacas + resumen"]
    P --> M["/panel/mis-entradas<br/>cancelar hasta 2 h antes"]
    S[Admin / SuperAdmin] --> A["/admin/peliculas · generos · salas"]
    S --> VE["/admin/ventas"]
    S --> R["/admin/reportes"]
    S --> CL["/admin/clientes"]
    SA[Solo SuperAdmin] --> AD["/admin/administradores"]
    SA --> CA["/admin/cargos"]
```

| Layout | Para quién | Cómo es |
|---|---|---|
| `PublicLayout` | Cartelera y cliente (`/cartelera`, `/panel/*`) | Barra superior (Navbar de react-bootstrap) que se colapsa en celular |
| `AppLayout` | Staff (`/admin/*`) | Barra lateral; en celular pasa arriba |

`Protected` (`components/auth/protected/`) es un `<Route>` sin path que devuelve `<Outlet />`: decide por rol, y sin sesión manda al login recordando a dónde se quería ir. El front solo esconde: quien autoriza de verdad es la API.

## Estructura

```
src/
  api/          Única capa que habla con el backend (request() agrega el token y traduce ProblemDetails)
  auth/         roles y campos de los formularios de cuenta (authFields)
  components/
    auth/       login, register, authContainer (Card que comparten), protected (rutas privadas con Outlet) y profile (Mi perfil)
    ui/         EntityForm, EntityCard, EntityGrid, FieldInput, ConfirmModal, PageNotFound, LoadingState, ErrorState, EmptyState, notifications
    billboard/  Cartelera pública y ficha (billboardPage, billboardFilters, filterChip, posterCard, moviePoster, movieDetailPage, movieSchedule, showtimeSchedule, showtimeSlot)
    purchases/  Compra (purchasePage, purchaseView, seatMap, seatButton, purchaseSummary, purchaseTotals) y listas de compras y ventas (myPurchases, purchaseList, purchaseCard, salesPage, salesFilters)
    reports/    Reportes de ventas y de ocupación (reportsPage, salesReport, occupancyReport, reportRangeForm, occupancyDateForm, summaryCards, movieSalesTable, occupancyTable)
    catalog/    ABM migrados a la estructura de la cátedra (películas con el buscador de TMDB y sus funciones, géneros, salas, cargos, clientes y administradores: <entidad>Dashboard, <entidad>Container, <entidad>Card, new<Entidad>)
    layout/     publicLayout (barra pública), appLayout y sidebar (panel del staff)
    services/auth/  AuthContext (auth.context.jsx + AuthContextProvider.jsx)
  hooks/        useEntityCrud, useEntityList, useAsyncData, useMovieShowtimes, useScreenOccupancy, useSeatSelection, usePurchaseList
  utils/        Fechas, dinero y butacas (sin estado)
```

Decisiones principales en la versión entregada (las vigentes están en [`../brain/03-decisiones/`](../brain/03-decisiones/indice-decisiones.md); la migración según la cátedra está en el backlog):

- **Genéricos para los ABM.** Géneros, salas, cargos, clientes y administradores son una configuración de campos sobre `EntityForm` + `EntityCard` + `EntityGrid` + `useEntityCrud`, no componentes copiados.
- **La API está aislada.** Los componentes nunca llaman a `fetch`; la forma del JSON se adapta solo en `src/api/`.
- **Los importes los decide el backend.** El resumen de compra calcula subtotal + cargo igual que la API para mostrarlo antes de confirmar, pero el total que vale es el que devuelve la compra.
- **Sin estilos inline.** Todo está en utilidades de Bootstrap o en `index.css`, con los colores de Bootstrap (`var(--bs-...)`).

## Deploy

Se publica en Azure Static Web App con `.github/workflows/deploy-frontend.yml`, en cada push a `main` que toca `frontend/`. El workflow hace el build con `VITE_API_URL` del environment `production` de GitHub y sube `dist/`. `public/staticwebapp.config.json` hace que las rutas de react-router respondan con `index.html` al recargar. Recursos y secretos: [`brain/04-arquitectura/deploy.md`](../brain/04-arquitectura/deploy.md).

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | ESLint (reglas de hooks y de React Refresh) |
| `npm run build` | Build de producción en `dist/`. No lee `.env.development`: necesita `VITE_API_URL` en el entorno |
| `npm run test` | Tests con Vitest + Testing Library (jsdom), una corrida |
| `npm run test:watch` | Los mismos tests, mirando cambios |

Qué cubren los tests:

| Archivo | Qué verifica |
|---|---|
| `src/components/auth/login/Login.test.jsx` y `register/Register.test.jsx` | Credenciales incorrectas o email repetido muestran el mensaje del backend, no guardan sesión y conservan lo escrito; email inválido o contraseñas distintas no llaman a la API; servidor caído da un error claro; el registro inicia la sesión |
| `src/components/auth/protected/Protected.test.jsx` | Sin sesión manda al login recordando la ruta; cada rol entra solo a lo suyo (cliente, Admin, SuperAdmin); una sesión vencida cuenta como sin sesión |
| `src/components/purchases/seatMap/SeatMap.test.jsx` | Butacas ocupadas deshabilitadas, marcar y desmarcar, máximo 10 (bloquea el resto y deja desmarcar), una butaca que se vende mientras se elige deja de contar |
| `src/components/purchases/purchaseSummary/PurchaseSummary.test.jsx` | Cálculo de subtotal + cargo (porcentaje, monto fijo por compra, redondeo como el back, sin cargo) y lo que muestra el resumen |
| `src/components/purchases/myPurchases/MyPurchases.test.jsx` y `auth/profile/Profile.test.jsx` | Mis entradas separa próximas y pasadas, con vacíos y error con "Reintentar"; Perfil guarda el nombre y muestra en un toast el error al cambiar la contraseña |

La app móvil está en [`../mobile/`](../mobile/).
