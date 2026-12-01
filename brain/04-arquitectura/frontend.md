---
tipo: arquitectura
descripcion: Cómo tiene que quedar frontend/ según la cátedra y los ADR, qué hay hoy y cómo se migra sin mezclar patrones.
actualizado: 2026-12-01
---

# Frontend

Todas las rutas de esta nota son relativas a `frontend/`. La regla base es [[catedra-frontend]]. Esta nota solo agrega lo propio del proyecto y los ADR que lo modifican.

> **Ojo: hoy el código todavía NO cumple con esta nota.** Se está migrando tarea por tarea ([[backlog]]).
> - Al tocar un archivo, se lleva al **objetivo** solo dentro del alcance de la tarea.
> - No se copia un patrón viejo a código nuevo "porque así está en otro archivo".
> - La tabla "Hoy → Objetivo" de abajo dice qué está viejo.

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
    ├── auth/                login/, register/, authContainer/, protected/
    ├── catalog/             (negocio: staff) genreDashboard/, genreCard/, newGenre/, movieDashboard/, …
    ├── billboard/           (negocio: público) billboardPage/, posterCard/, movieDetail/, …
    ├── purchases/           purchasePage/, seatMap/, purchaseSummary/, myPurchases/, sales/, …
    ├── reports/             reportsPage/, summaryCards/, …
    ├── ui/                  confirmModal/, pageNotFound/, loadingState/, errorState/, emptyState/, entityForm/, entityCard/, entityGrid/, fieldInput/, notifications.js
    ├── layout/              appLayout/, publicLayout/, sidebar/
    └── services/
        ├── auth/            auth.context.jsx + AuthContextProvider.jsx
        └── (sin theme/: tema oscuro fijo, [[0027-front-tema-oscuro-fijo-con-bootstrap]])
```

- **Cada componente va en su carpeta camelCase y el archivo en PascalCase**: `components/ui/confirmModal/ConfirmModal.jsx` ([[0017-front-un-componente-por-carpeta-camelcase]]).
- Si un componente crece se divide, como pide §3: `X.jsx` (React), `X.helpers.js` (JS puro), `X.data.js` (datos auxiliares) y `X.css` (solo si hace falta). Las llamadas al servidor **no** van en `X.services.js`: van en `src/api/` ([[0010-front-capa-api-separada]]).
- Las áreas exactas de `components/` (`catalog`, `billboard`…) se definen en cada tarea ENT/PAG. Si una tarea propone otra, se anota en la tarea.

## Reglas que suma el proyecto (además de la cátedra)

1. **Capa `api/`**: los componentes nunca llaman a `fetch`. `request()` de `api/httpClient.js` pone la URL (`VITE_API_URL`), el header `Authorization` y lee los errores ProblemDetails (`readApiError`). Lanza un `Error` con el `detail` del back y `err.status`. La forma del JSON se adapta solo acá, con `mapXFromBackend` / `mapXToBackend` ([[0010-front-capa-api-separada]], [[contrato-api]]).
2. **async/await** en lugar de `onSuccess` / `onError`: el componente hace `try { await addGenre(...); successToast(...) } catch (err) { errorToast(err.message) }` ([[0019-front-services-async-await]]).
3. **Genéricos para los ABM**: una entidad nueva es una configuración de campos sobre `EntityForm` + `EntityCard` + `EntityGrid` + `useEntityCrud`, no una copia de componentes ([[0011-front-componentes-genericos]]). Si al genérico le falta algo, **se extiende** el genérico.
4. **Sin estilos inline** (`style={{...}}`) y **sin comentarios en español** en el código ([[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]).
5. **Feedback siempre**: toast de éxito al crear, editar o eliminar; toast de error en cualquier falla; `ConfirmModal` antes de borrar o cancelar; estados de carga, vacío y error en cada pantalla. Nada de `alert`, `window.confirm` ni fallos silenciosos (§6).
6. **Accesibilidad básica**: `Form.Group controlId` + `Form.Label` en cada input, botones con texto o `aria-label`, `alt` en imágenes.
7. La URL del back **no** tiene valor por defecto en el código: sale de `.env.development` / `.env.local` (§3).
8. **Estilo de código**: 4 espacios, comillas dobles y `;` (§4).

## Hoy → Objetivo (qué está viejo)

| Hoy | Objetivo | Tarea |
|---|---|---|
| `auth/session.js` + `useSyncExternalStore` (`hooks/useSession.js`) | `AuthContext` en `components/services/auth/` con `handleUserLogin` / `handleUserLogout` y `jwt-decode` | [[AUT-01]] |
| `ProtectedRoute` envuelve `children` | `Protected` devuelve `<Outlet />` dentro de un `<Route>` sin path | [[AUT-02]] |
| Mensajes con `.msg-success` / `.msg-error` sueltos | Toasts con `successToast` / `errorToast` de `components/ui/notifications.js` (ya existen desde BAS-02) | [[GEN-05]] y cada pantalla |
| `window.confirm` (3 lugares: `MovieCard`, `PurchaseCard`, `MovieFunctionsPanel`) | `ConfirmModal` de `components/ui/confirmModal/` (ya lo usa `EntityCard` desde GEN-03) | [[ENT-05]], [[ENT-06]] y [[PAG-04]] |
| `*` redirige sin avisar | `PageNotFound` | [[BAS-04]] |
| `data-bs-theme="dark"` en cada componente | Una sola vez en `<html>` ([[0027-front-tema-oscuro-fijo-con-bootstrap]]) | [[GEN-06]] |
| Inputs, botones y cards a mano + 1665 líneas de `index.css` | Componentes de react-bootstrap | GEN, ENT, PAG |
| `React.lazy` + `RouteErrorBoundary` (clase) | Imports normales | [[PAG-07]] |
| Carpetas PascalCase por entidad, varios componentes por archivo | Un componente por carpeta camelCase | ENT, PAG |
| `MovieFunctionsPanel` (401 líneas, 3 pedidos por película) | Hook `useMovieShowtimes` + `ShowtimeList` + `ShowtimeForm` | [[ENT-06]] |
| Contraseña: solo largo | [[0020-contrasena-segura-en-back-y-front]] | [[AUT-05]] |
| Comillas simples y 2 espacios en varios archivos | 4 espacios, comillas dobles y `;` | En cada tarea (boy scout) |

## Variables de entorno

- `VITE_API_URL`: hoy vale `http://localhost:5288/api` en `.env.development`. Para apuntar a otro back se usa `.env.local`, que no se versiona.
- Toda variable nueva empieza con `VITE_` y se lee con `import.meta.env` (§3).
