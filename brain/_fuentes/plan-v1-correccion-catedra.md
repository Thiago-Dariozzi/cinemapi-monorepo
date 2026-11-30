# Plan de corrección según la cátedra — CinemAPIFront

> Borrador para revisar. Todavía no se modificó nada en el repo.
> Fuentes: el CLAUDE.md de la cátedra (en adelante **[Cát §n]**) y la documentación oficial de React (**[react.dev]**).
> Línea de base (rama `claude/quirky-wozniak-f01529`, commit `69881f8`): `npm run lint` ✅ 0 errores · `npm run build` ✅ · `npm run test` ✅ 27/27.
> Lint y tests están en verde, pero miden las reglas que se puso el propio proyecto, no las de la cátedra. Por eso no detectan lo que sigue.

---

## 1. Los errores más graves

| # | Gravedad | Qué pasa | Dónde | Qué pide la cátedra |
|---|---|---|---|---|
| G1 | 🔴 Crítica | **La autenticación no usa Context.** Es un *store* externo (`session.js` + `useSyncExternalStore`). Además, el `CLAUDE.md` del proyecto **prohíbe** agregar Context, así que la IA nunca lo iba a proponer | `auth/session.js`, `hooks/useSession.js` y 10 archivos que lo consumen | `AuthContext` en `services/auth/` (`auth.context.jsx` + `AuthContextProvider.jsx`) con `handleUserLogin` / `handleUserLogout`, consumido con `useContext` [Cát §8, §9] |
| G2 | 🔴 Crítica | **Hay fallos silenciosos y falta feedback.** En Géneros no se avisa nada al crear, editar o eliminar. En Películas no se avisa al editar ni al eliminar, y en Salas no se avisa al eliminar. Si falla la carga, `useEntityList` solo hace `console.error`: el select de géneros queda vacío sin ningún aviso. No hay toasts | `hooks/useEntityList.js`, `hooks/useEntityCrud.js`, los dashboards | Toast de éxito al crear, editar o eliminar y toast de error en todas las fallas, con `notifications.js` (`successToast` / `errorToast`) y react-toastify [Cát §6] |
| G3 | 🔴 Crítica | **Hay un class component**, que la cátedra prohíbe | `common/RouteErrorBoundary.jsx` | Solo componentes funcionales con arrow functions [Cát §1, §13]. React no permite escribir un *error boundary* como función [react.dev], así que hay que sacarlo junto con `lazy`/`Suspense` |
| G4 | 🟠 Alta | **`window.confirm` en lugar de un modal** | `EntityCard.jsx:72`, `MovieCard.jsx:76`, `PurchaseCard.jsx:14`, `MovieFunctionsPanel.jsx:253` | Un modal de confirmación ("¿Desea eliminarlo?" con "Cancelar" / "Sí, deseo eliminarlo") hecho con el `Modal` de react-bootstrap [Cát §11] |
| G5 | 🟠 Alta | **Casi no se usa react-bootstrap.** Los `<input>`, `<select>`, `<button>`, `<form>` y las cards están hechos a mano, con 1665 líneas de CSS propio | `common/*`, casi todos los componentes, `index.css` | `Card`, `Form`, `FormGroup`, `Row`, `Col`, `Button`, `Badge` y `Modal`, más utilidades de Bootstrap, "en lugar de CSS propio, siempre que se pueda" [Cát §4] |
| G6 | 🟠 Alta | **`MovieFunctionsPanel` tiene 401 líneas** y hace **3 pedidos por película** (N+1): cada card vuelve a pedir todas las salas y todas las películas | `Showtimes/MovieFunctionsPanel.jsx`, `Movies/MovieCard.jsx` (189 líneas, no usa `EntityCard`) | Componentes chicos, lógica fuera del JSX [Cát §4]; datos en un hook [react.dev] |
| G7 | 🟠 Alta | **No existe `PageNotFound`.** La ruta `*` redirige en silencio | `App.jsx:75` | Componente `PageNotFound` con un h2 y un botón para volver [Cát §7] |
| G8 | 🟠 Alta | **El ruteo no sigue el patrón de la cátedra.** `ProtectedRoute` envuelve `children` en vez de devolver `<Outlet />`, y `BrowserRouter` está en `App` | `auth/ProtectedRoute.jsx`, `App.jsx`, `main.jsx` | `<Route>` sin path con `Protected` → `<Outlet />`. `BrowserRouter` y los providers van en `main.jsx`; las rutas, en `App.jsx` [Cát §3, §7] |
| G9 | 🟠 Alta | **La validación de contraseña es más débil:** solo pide 8 caracteres. El regex de email está duplicado | `auth/authFields.js`, `Users/userFields.jsx` | Más de 7 caracteres, al menos una mayúscula y una minúscula (y un número). Validaciones generales en `helpers/validations.js` [Cát §3, §8] |
| G10 | 🟡 Media | **La estructura de carpetas es otra.** Hay carpetas de entidad en PascalCase con varios componentes cada una, y `auth/` y `pages/` quedan fuera de `components/` | `src/components/*`, `src/auth`, `src/pages` | Cada componente en su propia carpeta camelCase, organizada por área (`auth/`, negocio, `ui/`, `services/`) [Cát §3] |
| G11 | 🔴 Crítica (mobile) | **El login de la app móvil es falso:** solo comprueba que el email exista y **acepta cualquier contraseña**. Además, toda la app está en un solo `App.js`, con `function` en lugar de arrow function y la URL hardcodeada | `CinemapiPhone/App.js` | [Cát §10]. Hoy el `CLAUDE.md` prohíbe tocar esta carpeta (ver D5) |
| G12 | 🔴 Crítica (contexto IA) | **Los documentos de contexto contradicen a la cátedra y están viejos.** `CLAUDE.md` y la skill `react-cineapi` prohíben Context y librerías nuevas. `CAMBIOS_FRONTEND.md`, `docs/hallazgos-iniciales.md` y `docs/auditoria-frontend.md` hablan de archivos que ya no existen (`Tickets/`, `AdminPanel.jsx`, login de demo) | raíz, `docs/`, `.claude/` | Esta es la causa principal de las "alucinaciones" de la IA |

### Otros hallazgos (media / baja)

- `main.jsx` no tiene `<StrictMode>`, aunque Vite lo incluye en la plantilla y React lo recomienda [react.dev].
- `index.html`: `lang="en"` y el título `cine-frontend`.
- El estilo de código está mezclado: 73 archivos importan con comillas simples, y `App.jsx` y `main.jsx` usan 2 espacios y no llevan `;`. La cátedra pide 4 espacios, comillas dobles y `;` [Cát §4].
- Quedan comentarios en español: `App.jsx:15,26,47,64`, `MovieFunctionsPanel.jsx:125-126` y los tests.
- `<main>` anidado: `AppLayout` ya tiene un `<main>` y cada dashboard pone otro.
- `httpClient.js:3` tiene la URL como valor por defecto (`?? "http://localhost:5288/api"`). La cátedra dice "nunca hardcodees la URL" [Cát §3].
- Hay varios componentes por archivo: `LoadState.jsx` (3), `MovieDetailPage` (`MovieSchedule`), `ReportsPage` (2 secciones), `PurchasePage` (`PurchaseView`), `BillboardFilters` (`Chip`) y `App` (`HomeRedirect`).
- Nombres: `Movies/Dashboard.jsx` debería llamarse `MovieDashboard`, `NewMovieData.js` → `NewMovie.data.js` [Cát §3], y algunos handlers no usan `handleXxx` (`startEditing`, `cancelEditing`, `runAction`, `applyPreset`, `setFilter`).
- Precios con `$${valor}` en lugar de `formatMoney` (`MovieCard.jsx:146`, `MovieFunctionsPanel.jsx:300`).
- Textos visibles en inglés: los roles "SuperAdmin" y "Admin" (`auth/roles.js`).
- Se usan emojis como íconos. La cátedra usa `react-bootstrap-icons`.
- Hay un `key` con índice en `EntityForm.jsx:82`.
- `useEntityCrud` creció demasiado (`silentMutationErrors`, `loadedRequest`, `refreshing`). Se simplifica cuando entren los toasts.
- Las librerías que importan vienen de `react-router-dom`. La cátedra usa `react-router` (en la v7 es el mismo paquete).
- No hay `jwt-decode`: la expiración se toma de `expiresAt` del backend. La cátedra lo hace con `jwt-decode` [Cát §2, §7].

### Lo que ya está bien (no hay que rehacerlo)

La capa `api/` está separada y no tiene `fetch` en los componentes; ese fue el feedback del profe. Hay variables de entorno con `VITE_`. No quedan estilos inline. Las `key` usan el `id`. Los componentes se exportan con `export default` al final. Los formularios son controlados y validan con `onSubmit` + `preventDefault`. Los efectos tienen dependencias y limpieza. Los errores del backend se muestran con su texto. Hay tests de login, rutas, butacas y resumen.

---

## 2. Contexto para que la IA no alucine

Propuesta: un índice corto que siempre se carga y, detrás, documentos con fuente explícita. La regla central es **"si no está en la cátedra ni en react.dev, preguntar; nunca inventar"**.

```
CLAUDE.md                      Índice corto (≈100 líneas): stack, orden de prioridad de las fuentes,
                               reglas de oro, Definition of Done y links a docs/contexto
docs/
  contexto/
    01-catedra.md              El CLAUDE.md del profe, copia LITERAL (fuente de verdad, no se edita)
    02-react-oficial.md        Solo lo que la cátedra no cubre, con el link a react.dev en cada regla
                               (error boundaries, StrictMode, useId, keys, "You might not need an effect")
    03-decisiones.md           Dónde el proyecto se aparta de la cátedra y por qué (ADR cortos):
                               api/ separada (feedback del profe), genéricos EntityForm, Vitest
    04-dominio.md              Glosario ES↔EN (Película=Movie, Función=Showtime, Sala=Screen, Cargo=Fee,
                               Compra=Purchase), roles y rutas por rol
    05-contrato-backend.md     Endpoints y DTOs reales (verificados contra ../CinemAPI, no supuestos)
  backlog/
    README.md                  Cómo se trabaja una iteración: Definition of Ready / Done, formato de commit
    backlog.md                 Iteraciones con su estado (este documento, sección 3)
  archivo/                     CAMBIOS_FRONTEND.md, hallazgos-iniciales.md, auditoria-frontend.md
                               (se conservan como historia, marcados "OBSOLETO, no usar como contexto")
.claude/
  skills/react-cineapi         Reescrita según la cátedra (Context, toasts, react-bootstrap, Outlet)
  skills/nueva-pantalla-crud   Actualizada a la nueva estructura
  skills/testing-react         Ajustada (hoy dice globals: true y el repo no los usa)
  agents/revisor-frontend      Revisa contra 01-catedra.md primero
```

**Orden de prioridad cuando dos fuentes chocan** (va escrito en `CLAUDE.md`):
1. Pedido explícito del usuario en la sesión.
2. Feedback escrito del profe (`03-decisiones.md`).
3. Cátedra (`01-catedra.md`).
4. react.dev (`02-react-oficial.md`).
5. Si nada de eso lo cubre: **preguntar**.

> ⚠️ No pude leer `loncho-richard/veladapass`: GitHub devuelve 404 y la sesión no tiene acceso, así que debe ser privado. La estructura de arriba es una propuesta genérica. Si me das acceso o me pegás su árbol de archivos y su CLAUDE.md, la ajusto para que sea igual.

---

## 3. Backlog de iteraciones

Cada iteración toca **pocos archivos**, se hace en **un commit** (Conventional Commits) y cierra con `npm run lint` + `npm run build` + `npm run test` y una prueba manual de la ruta afectada.
Regla *boy scout*: en cada archivo que se toque se corrige también el estilo (4 espacios, comillas dobles, `;`, sin comentarios en español).

### Fase 0 — Contexto (solo documentación, sin código)

| It. | Qué | Archivos |
|---|---|---|
| 00 | Nuevo `CLAUDE.md` + `docs/contexto/01..05` + `docs/backlog/` + mover los docs viejos a `docs/archivo/` | `CLAUDE.md`, `docs/**`, `CAMBIOS_FRONTEND.md` |
| 01 | Reescribir las skills y el agente revisor según la cátedra | `.claude/skills/*`, `.claude/agents/revisor-frontend.md` |

### Fase 1 — Base de la cátedra

| It. | Qué | Archivos | Regla |
|---|---|---|---|
| 02 | `lang="es"`, título; `StrictMode`; `BrowserRouter` a `main.jsx`; imports desde `react-router` | `index.html`, `main.jsx`, `App.jsx`, `package.json` | Cát §3, §7 · react.dev |
| 03 | react-toastify + `ui/notifications.js` (`successToast` / `errorToast`) + `ToastContainer` | `main.jsx`, nuevo `notifications.js` | Cát §2, §6 |
| 04 | `ui/confirmModal/ConfirmModal.jsx` (Modal de react-bootstrap) | nuevo | Cát §11 |
| 05 | `ui/pageNotFound/PageNotFound.jsx` + ruta `*` | nuevo, `App.jsx` | Cát §7 |
| 06 | `helpers/validations.js`: email y contraseña con las reglas de la cátedra (antes, verificar las reglas del backend) | nuevo, `authFields.js`, `userFields.jsx` | Cát §3, §8 |

### Fase 2 — Autenticación con Context (G1, G8)

| It. | Qué | Archivos |
|---|---|---|
| 07 | `services/auth/auth.context.jsx` + `AuthContextProvider.jsx` (token en el estado, `handleUserLogin` / `handleUserLogout`, `jwt-decode` para la expiración, `localStorage` con `"cinemapi-token"`). `httpClient` sigue recibiendo el token por `configureHttpClient` | `auth/session.js`, `hooks/useSession.js`, `main.jsx` |
| 08 | `Protected` con `<Outlet />` y rutas privadas anidadas en un `<Route>` sin path (con roles) | `auth/ProtectedRoute.jsx` (+ test), `App.jsx` |
| 09 | `AuthContainer` con `children` para Login y Register | `auth/Login.jsx` (+ test), `auth/Register.jsx` |
| 10 | Consumidores del contexto | `Layout/Sidebar.jsx`, `Layout/PublicLayout.jsx`, `pages/Profile.jsx`, `pages/MovieDetailPage.jsx` |
| 11 | *(Opcional, ver D7)* `ThemeContext` + `ToggleTheme` | `services/theme/*`, `ui/toggleTheme/*` |

### Fase 3 — Componentes genéricos con react-bootstrap (G2, G5)

| It. | Qué | Archivos |
|---|---|---|
| 12 | `FieldInput` / `FieldBody` → `Form.Group controlId`, `Form.Control` / `Form.Select` / `Form.Check`, `isInvalid` + `Form.Control.Feedback`, foco en el primer campo inválido (`useRef`) | `common/FieldInput.jsx`, `common/FieldBody.jsx`, `common/fieldValidation.js` |
| 13 | `EntityForm` → `Form` + `Button`, sin `key` con índice | `common/EntityForm.jsx` |
| 14 | `EntityCard` → `Card` + `Badge` + `Button` + `ConfirmModal` | `common/EntityCard.jsx` |
| 15 | `EntityGrid` → `Row` / `Col`; `LoadState` dividido en 3 componentes de `ui/` | `common/EntityGrid.jsx`, `common/LoadState.jsx` |
| 16 | Hooks: toasts de éxito y error en `useEntityCrud` (simplificado); `useEntityList` deja de fallar en silencio; revisar `useAsyncData` y `usePurchaseList` | `hooks/*.js` |

### Fase 4 — Entidades (una por iteración, empezando por la más simple)

Cada una: carpetas camelCase (si se aprueba D4), `<section>` en lugar de `<main>`, toasts y el estilo de código.

| It. | Entidad | Archivos |
|---|---|---|
| 17 | Géneros (queda como referencia) | `Genres/*` (5) |
| 18 | Salas | `Screens/*` (5) |
| 19 | Cargos | `Fees/*` (5) |
| 20 | Usuarios + búsqueda | `Users/*` (6) |
| 21 | Películas: `MovieCard` pasa a `EntityCard`; `Dashboard` → `MovieDashboard`; `NewMovie.data.js`; `formatMoney` | `Movies/*` (7, incluido el test) |
| 22 | Funciones: `MovieFunctionsPanel` → hook `useMovieShowtimes` + `ShowtimeList` + `ShowtimeForm`. Salas y películas se cargan una vez en `MovieDashboard` (se va el N+1) | `Showtimes/MovieFunctionsPanel.jsx` |

### Fase 5 — Páginas y layouts

| It. | Qué | Archivos |
|---|---|---|
| 23 | Cartelera | `pages/BillboardPage.jsx`, `Billboard/BillboardFilters.jsx` (sacar `Chip`), `PosterCard.jsx`, `MoviePoster.jsx` |
| 24 | Ficha de película | `pages/MovieDetailPage.jsx` (sacar `MovieSchedule`), `Billboard/ShowtimeSchedule.jsx` |
| 25 | Compra | `pages/PurchasePage.jsx` (sacar `PurchaseView`), `Purchases/SeatMap.jsx`, `PurchaseSummary.jsx` (+ tests), `hooks/useSeatSelection.js` |
| 26 | Mis entradas | `pages/MyPurchases.jsx`, `Purchases/PurchaseCard.jsx` (`ConfirmModal`), `PurchaseList.jsx`, `PurchaseTotals.jsx` |
| 27 | Ventas | `pages/SalesPage.jsx`, `Purchases/SalesFilters.jsx` |
| 28 | Reportes | `pages/ReportsPage.jsx` (sacar las secciones), `Reports/*` (6) |
| 29 | Layouts: quitar `lazy` y `RouteErrorBoundary` (G3); íconos de `react-bootstrap-icons` (D2) | `Layout/*`, `common/RouteErrorBoundary.jsx`, `routes/LegacyMovieRedirect.jsx`, `App.jsx` |

### Fase 6 — API y cierre

| It. | Qué | Archivos |
|---|---|---|
| 30 | Capa api: sin URL por defecto; repasar los mapeos (`updateGenre` devuelve `isActive: true` fijo); decisión D6 | `api/*.js` (11) |
| 31 | `utils/`: revisar contra la cátedra (`helpers/`) | `utils/*.js` (4) |
| 32 | `index.css`: borrar las clases que ya no se usan después de la migración | `index.css` |
| 33 | README, tests y una auditoría final contra `01-catedra.md` | `README.md`, `*.test.jsx` |

### Fase 7 — App móvil (solo si se aprueba D5)

| It. | Qué |
|---|---|
| 34 | Login real contra `POST /api/auth/login`, URL por variable de entorno, arrow functions (G11) |
| 35 | `screens/` + React Navigation con bottom tabs + `FlatList`, como en Book Champions mobile [Cát §10] |

---

## 4. Decisiones pendientes

| | Pregunta | Recomendación |
|---|---|---|
| D1 | Cuando la cátedra choca con el `CLAUDE.md` actual (Context, toasts, CSS propio), ¿gana la cátedra? | **Sí**, salvo lo que haya pedido el profe por escrito (api separada, sin estilos inline, sin comentarios en español, genéricos) |
| D2 | ¿Instalo `react-toastify`, `jwt-decode` y `react-bootstrap-icons`? Las tres son del stack de la cátedra | **Sí** |
| D3 | ¿Saco `React.lazy` y el error boundary de clase? | **Sí.** La cátedra no ve lazy loading y el boundary obliga a usar una clase |
| D4 | ¿Reestructuro las carpetas a camelCase, un componente por carpeta? Es el cambio más grande y el que más ensucia el historial de git | **Sí, pero entidad por entidad** (fase 4), no todo de una |
| D5 | ¿Incluyo `CinemapiPhone/` (login falso)? Hoy el `CLAUDE.md` lo prohíbe | **Sí, en la fase 7**, con permiso explícito |
| D6 | ¿Los services pasan al patrón `onSuccess` / `onError` de la cátedra o se quedan con `async/await` + `throw`? El programa también enseña async/await | **Quedarse con async/await** y documentarlo en `03-decisiones.md` |
| D7 | ¿Agrego `ThemeContext` + `ToggleTheme`? | Opcional: solo si el profe lo pide en la entrega |
| D8 | ¿Acceso a `veladapass`? | Darme acceso o pegar su estructura |
| D9 | ¿Está disponible el backend (`../CinemAPI`) para verificar las reglas de contraseña y los DTOs antes de la iteración 06? | Si no, la regla de contraseña queda como la de la cátedra y se avisa al back |
