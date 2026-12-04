---
tipo: arquitectura
descripcion: Cómo tiene que quedar frontend/ según la cátedra y los ADR, qué hay hoy y cómo se migra sin mezclar patrones.
actualizado: 2026-12-04
---

# Frontend

Todas las rutas de esta nota son relativas a `frontend/`. La regla base es [[catedra-frontend]]. Esta nota solo agrega lo propio del proyecto y los ADR que lo modifican.

> **La migración a la forma de la cátedra terminó con [[CIE-04]] (2026-12-04).** La tabla "Hoy → Objetivo" de abajo quedó vacía. Si aparece algo viejo, se anota ahí con su tarea y no se copia a código nuevo.

## Stack

| Tema | Objetivo | Fuente |
|---|---|---|
| Lenguaje | JavaScript (`.js` / `.jsx`). **Nada de TypeScript** | [[catedra-frontend]] §1 |
| Componentes | Funcionales con arrow function y `export default` al final. **Nada de class components** | §1, §4, [[0018-front-sin-lazy-ni-error-boundary-de-clase]] |
| Build | Vite (`npm run dev` en `localhost:5173`) | §2 |
| UI | `react-bootstrap` + Bootstrap 5 y clases utilitarias; CSS propio solo si no hay alternativa | §2, §4, [[0016-front-ui-con-react-bootstrap]] |
| Íconos | `react-bootstrap-icons` (no emojis como íconos) | §2, [[0016-front-ui-con-react-bootstrap]] |
| Ruteo | `react-router` v7 (`BrowserRouter` en `main.jsx`, rutas en `App.jsx`) | §2, §7 |
| Notificaciones | `react-toastify` con `ToastContainer` en la raíz y helpers en `notifications.js` | §2, §6, [[0015-front-notificaciones-toastify-y-confirm-modal]] |
| Auth | JWT en `localStorage` + `jwt-decode` para la expiración + `AuthContext` | §2, §8, §9, [[0014-front-auth-con-context-y-jwt-decode]] |
| HTTP | `fetch` nativo, **solo** en `src/api/` | §2, [[0010-front-capa-api-separada]] |
| Tests | Vitest + Testing Library (no lo pide la cátedra; se mantiene) | [[testing-frontend]] |

## Estructura objetivo

```
src/
├── main.jsx                 StrictMode + AuthContextProvider + BrowserRouter + ToastContainer
├── App.jsx                  solo rutas
├── index.css                lo mínimo que react-bootstrap no resuelve
├── api/                     una función por endpoint, por entidad (<entidad>Api.js) + httpClient.js
├── helpers/                 validations.js (email, contraseña, etc.)
├── utils/                   formato y cálculos puros (dates, money, seats)
└── components/
    ├── auth/                login/, register/, authContainer/, protected/, profile/
    ├── catalog/             (negocio: staff) genreDashboard/, genreCard/, newGenre/, movieDashboard/, …
    ├── billboard/           (negocio: público) billboardPage/, billboardFilters/, filterChip/, posterCard/, moviePoster/, movieDetailPage/, movieSchedule/, showtimeSchedule/, showtimeSlot/
    ├── purchases/           purchasePage/, purchaseView/, seatMap/, seatButton/, purchaseSummary/, purchaseTotals/, myPurchases/, purchaseList/, purchaseCard/, salesPage/, salesFilters/
    ├── reports/             reportsPage/, salesReport/, occupancyReport/, reportRangeForm/, occupancyDateForm/, summaryCards/, movieSalesTable/, occupancyTable/
    ├── ui/                  confirmModal/, pageNotFound/, loadingState/, errorState/, emptyState/, entityForm/, entityCard/, entityGrid/, fieldInput/, notifications.js
    ├── layout/              appLayout/, publicLayout/, sidebar/
    └── services/
        ├── auth/            auth.context.jsx + AuthContextProvider.jsx
        └── (sin theme/: tema oscuro fijo, [[0027-front-tema-oscuro-fijo-con-bootstrap]])
```

- **Cada componente va en su carpeta camelCase y el archivo en PascalCase**: `components/ui/confirmModal/ConfirmModal.jsx` ([[0017-front-un-componente-por-carpeta-camelcase]]).
- Si un componente crece se divide, como pide §3: `X.jsx` (React), `X.helpers.js` (JS puro), `X.data.js` (datos auxiliares) y `X.css` (solo si hace falta). Las llamadas al servidor **no** van en `X.services.js`: van en `src/api/` ([[0010-front-capa-api-separada]]).
- Las áreas exactas de `components/` (`catalog`, `billboard`…) se definen en cada tarea ENT/PAG. Si una tarea propone otra, se anota en la tarea. `catalog/` quedó confirmada en [[ENT-01]] para las entidades del staff y `billboard/` en [[PAG-01]] para la cartelera pública. Las pantallas se mudan de `pages/` a su área. Una carpeta vieja en PascalCase (`Billboard/`) se vacía entera en la misma tarea: con `billboard/` al lado, en Windows y macOS serían la misma carpeta.
- La cartelera: los filtros se leen de la URL (`useSearchParams`) y cada chip es un `FilterChip` (`Button` con `aria-pressed`) que recibe `value` y `onSelect`. Cada película es una `PosterCard` (`Card` con `as={Link}`) en un `Row` / `Col`, y `MoviePoster` muestra el ícono `Film` y el título si no hay afiche ([[PAG-01]]).
- La ficha: `MovieDetailPage` decide qué pasa al tocar "Comprar" (sin sesión, al login con `state.from` y `state.notice`; con sesión, a la compra). `MovieSchedule` elige entre fuera de cartelera, carga, error, vacío y los horarios; `ShowtimeSchedule` arma los chips de los días con `FilterChip` y cada función es un `ShowtimeSlot`: un `Button` si se puede comprar o una `Card` si está agotada o quien mira es staff. Una navegación es un `Link` con clases `btn`, no un `Button as={Link}`, que le pone `role="button"` ([[PAG-02]]).
- La compra: `PurchasePage` solo lee `showtimeId` y monta `PurchaseView` con `key={showtimeId}`, así la selección arranca de cero si cambia la función. `PurchaseView` carga el mapa y el cargo, y confirma en `handleConfirm`: el éxito y los errores salen en toasts, y un 409 (butaca vendida) recarga el mapa. `SeatMap` arma las filas con un `SeatButton` por butaca; las butacas siguen con CSS propio (`.seat*`), porque Bootstrap no tiene nada parecido ([[PAG-03]]).
- Las ventas: `SalesPage` guarda los filtros en un estado y cada cambio vuelve a pedir `GET /purchase` con ellos; cambiar de película limpia la función. `SalesFilters` es un `Form` con `Form.Select` y `Form.Control` en un `Row` / `Col` y un solo `handleChange` que usa el `name` de cada control. El resumen (compras, entradas vendidas y recaudado, solo de las confirmadas) sale de `describeSales` en `SalesPage.helpers.js` ([[PAG-05]]).
- Mis entradas y Perfil: `MyPurchases` (`purchases/myPurchases/`) separa las compras en próximas y pasadas con `splitPurchases` (`MyPurchases.helpers.js`) y usa los mismos estados de carga, error y vacío que las demás pantallas. `Profile` (`auth/profile/`) son dos `EntityForm` (datos y contraseña) ([[CIE-04]]).
- Los layouts (`layout/`): `PublicLayout` es un `Navbar` de react-bootstrap y `AppLayout` arma el menú lateral (`Sidebar`) y el contenido con utilidades de Bootstrap (`d-flex`, `flex-md-row`, `min-vh-100`). El menú lateral sigue con CSS propio (`.sidebar*`) porque es fijo en la compu y pasa arriba en el celular ([[CIE-04]]).
- Los reportes: `ReportsPage` solo arma el título y las dos secciones. `SalesReport` y `OccupancyReport` guardan cada uno su rango o su día, piden el reporte con `useAsyncData` y eligen entre carga, error, vacío y el reporte; `SummaryCards` y las tablas muestran lo que suma el back, sin sumar nada en el front. Los formularios (`ReportRangeForm`, con los rangos rápidos en `FilterChip`, y `OccupancyDateForm`) son `Form` de react-bootstrap con las fechas `required`: el rango (desde posterior a hasta, más de 366 días) lo valida solo el back, y su mensaje sale en el `ErrorState`, sin "Reintentar" si es un 400 ([[PAG-06]]).

### Patrón de un ABM (modelo: Géneros, [[ENT-01]])

```
components/catalog/
├── genreFields.js                 campos y mensajes, sin JSX (los usan el alta y la card)
├── genreDashboard/                GenreDashboard.jsx + .helpers.js (cálculos puros) + test
├── genreContainer/                EntityGrid con un renderItem que arma la card
├── genreCard/                     EntityCard + la vista de la card (Card.Title, Card.Text, íconos)
└── newGenre/                      EntityForm + NewGenre.data.js (estado inicial del formulario)
```

- El dashboard usa `useEntityCrud` y decide qué mostrar en una función arriba del `return` (`renderGenres`): `LoadingState` mientras carga o reintenta después de un error (con `reloadAfterMutation`, como en Cargos, la recarga después de guardar no tapa la lista), `ErrorState` con `onRetry={reload}`, `EmptyState` si la lista está vacía y, si no, el contenedor.
- Título: `<h1 className="h2 text-warning mb-4">` con el mismo ícono de `react-bootstrap-icons` que el menú; sin emoji. La pantalla es un `<section>`, porque el `<main>` lo pone el layout.
- La vista de la card no usa clases propias (`entity-card__*`) sino `Card.Title` y `Card.Text` de react-bootstrap.
- El estado inicial del alta arranca en `""` en todos los inputs, también los numéricos (§5); la validación del campo avisa si falta. Si un texto de la card necesita lógica (plurales, totales), va en `<Entidad>Card.helpers.js` con su test ([[ENT-02]]).
- No se muestra un dato que la API no puede variar: `GET` de las entidades del catálogo devuelve solo las activas, así que la card no lleva un badge de "Activa". Un estado que sí cambia (por ejemplo, el cargo vigente) va en un `Badge` de react-bootstrap, y los avisos de la pantalla en un `Alert` ([[ENT-03]]).
- Usuarios son la excepción a "solo activas": `GET /api/user` trae también los dados de baja, así que la card lleva un `Badge` "Activo" / "Dado de baja" y el botón "Reactivar". Una misma pantalla sirve para los dos roles: los textos y el ícono de cada uno salen de `UserDashboard.data.js`. El buscador es un `Form` de react-bootstrap con `role="search"`, y si no hay resultados el `EmptyState` dice "Nadie coincide con …" ([[ENT-04]]).
- Si la card necesita un `select` con opciones del back (el género de una película), `EntityCard` recibe `optionsSources`, igual que `EntityForm`. Lo que va debajo de los botones en la vista (el panel de funciones) se pasa como `children`. Los datos que comparten todas las cards (géneros, salas) los carga el dashboard una vez y los baja por props ([[ENT-05]]).
- Las funciones de cada película: `MovieShowtimes` (en la card) usa `useMovieShowtimes(movieId)` para cargar, crear y borrar, y arma `ShowtimeList` (con `ConfirmModal`) y `ShowtimeForm`. La ocupación de la sala para avisar superposiciones sale de `useScreenOccupancy(screenId, date)`, y el cálculo (duración + 15 min de limpieza) está en `ShowtimeForm.helpers.js`. Los pedidos con efecto usan `ignore` ([[react-oficial]]); lo que pasa por un evento (alta, baja, reintentar) va en el handler ([[ENT-06]]).

## Reglas que suma el proyecto (además de la cátedra)

1. **Capa `api/`**: los componentes nunca llaman a `fetch`. `request()` de `api/httpClient.js` pone la URL (`VITE_API_URL`), el header `Authorization` y lee los errores ProblemDetails (`readApiError`). Lanza un `Error` con el `detail` del back y `err.status`. La forma del JSON se adapta solo acá, con `mapXFromBackend` / `mapXToBackend` ([[0010-front-capa-api-separada]], [[contrato-api]]).
2. **async/await** en lugar de `onSuccess` / `onError`: el componente hace `try { await addGenre(...); successToast(...) } catch (err) { errorToast(err.message) }` ([[0019-front-services-async-await]]).
3. **Genéricos para los ABM**: una entidad nueva es una configuración de campos sobre `EntityForm` + `EntityCard` + `EntityGrid` + `useEntityCrud`, no una copia de componentes ([[0011-front-componentes-genericos]]). Si al genérico le falta algo, **se extiende** el genérico.
4. **Sin estilos inline** (`style={{...}}`) y **sin comentarios en español** en el código ([[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]).
5. **Feedback siempre**: toast de éxito al crear, editar o eliminar; toast de error en cualquier falla; `ConfirmModal` antes de borrar o cancelar; estados de carga, vacío y error en cada pantalla. Nada de `alert`, `window.confirm` ni fallos silenciosos (§6).
6. **Accesibilidad básica**: `Form.Group controlId` + `Form.Label` en cada input, botones con texto o `aria-label`, `alt` en imágenes.
7. La URL del back **no** tiene valor por defecto en el código: sale de `.env.development` / `.env.local` (§3). Si falta, `httpClient.js` falla al cargar con "Falta VITE_API_URL…" ([[CIE-01]]). Las funciones `updateX` de `api/` no arman el ítem actualizado: `useEntityCrud` mezcla lo enviado con el ítem de la lista.
8. **Estilo de código**: 4 espacios, comillas dobles y `;` (§4).
9. **Tema oscuro una sola vez**: `data-bs-theme="dark"` va solo en `<html>` (`frontend/index.html`); ningún componente lo repite, y así también los `Modal` (que se abren fuera de la pantalla), los `Alert` y los `ProgressBar` salen oscuros ([[0027-front-tema-oscuro-fijo-con-bootstrap]], [[GEN-06]]).
10. **`index.css` con los colores de Bootstrap**: sin variables propias en `:root` (`var(--bs-warning)`, `var(--bs-secondary-color)`, `var(--bs-border-color)`…) y sin pisar clases de Bootstrap como `.btn`. Cada clase que queda tiene al menos un uso ([[CIE-03]]).

## Hoy → Objetivo (qué está viejo)

| Hoy | Objetivo | Tarea |
|---|---|---|

Sin filas pendientes desde [[CIE-04]] (2026-12-04): ya no quedan `pages/` ni carpetas en PascalCase, todo el código usa comillas dobles y 4 espacios, y lo que queda en `index.css` es lo que Bootstrap no resuelve (el mapa de butacas, el menú lateral fijo y los links activos en dorado). La auditoría está en `brain/00-inbox/auditoria-frontend-2026-12-04.md`.

## Variables de entorno

- `VITE_API_URL`: hoy vale `http://localhost:5288/api` en `.env.development`. Para apuntar a otro back se usa `.env.local`, que no se versiona. `npm run build` no lee `.env.development`: el build para publicar necesita `VITE_API_URL` en el entorno. En el deploy sale de la variable `VITE_API_URL` del environment `production` de GitHub ([[CIE-05]], [[deploy]]). Los tests usan `http://api.test` (`test.env` de `vite.config.js`).
- Toda variable nueva empieza con `VITE_` y se lee con `import.meta.env` (§3).

## Deploy

Azure Static Web App, con `.github/workflows/deploy-frontend.yml` desde `main`. `public/staticwebapp.config.json` tiene el `navigationFallback` a `index.html` para que una ruta de react-router (por ejemplo `/cartelera/<id>`) no dé 404 al recargar. Detalle en [[deploy]].
