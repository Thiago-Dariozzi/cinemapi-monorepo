---
name: react-catedra
description: Cómo escribir React en frontend/ según los apuntes de la cátedra (Proyecto de Laboratorio, UA) y los ADR del proyecto. Componentes funcionales, react-bootstrap, toasts, AuthContext, react-router con Outlet, capa api, carpetas camelCase. Usar al escribir o modificar cualquier archivo .js/.jsx de frontend/.
---

# React en CinemAPI según la cátedra

**Fuente de verdad:** `brain/05-catedra/catedra-frontend.md` (copia literal de los apuntes del profesor) y los ADR de `brain/03-decisiones/`. Esta skill es un resumen operativo. Si choca con esos documentos, **ganan ellos**. Lo que la cátedra no cubre está en `brain/05-catedra/react-oficial.md`, cada regla con su link a react.dev.

> **El código todavía está en migración.** Antes de copiar un patrón de otro archivo, fijate en la tabla "Hoy → Objetivo" de `brain/04-arquitectura/frontend.md`. Si el patrón está en la columna "Hoy", **no se copia**: se escribe como dice el objetivo. Solo se migra lo que está dentro del alcance de la tarea.

## Lo no negociable (lo corrige el profesor)

- JavaScript (`.js` / `.jsx`). **Nada de TypeScript.**
- Componentes funcionales con arrow function: `const Name = ({ a, b }) => { ... }` y `export default Name;` al final. **Nada de class components.**
- Props desestructuradas en la firma. Handlers `handleXxx`; props que reciben callbacks `onXxx`. En el JSX se pasa la referencia: `onClick={handleClick}`.
- 4 espacios, comillas dobles y `;`.
- La lógica va fuera del JSX (variables o funciones arriba del `return`), con un solo elemento raíz.
- Listas con `.map()` y `key={item.id}`, **nunca el índice**.
- Renderizado condicional con ternario o `&&`; en el JSX no van `if`, `for` ni `while`.
- `useEffect` siempre con arreglo de dependencias. Si algo responde a un evento, va en el handler, no en un efecto.
- Nada de `alert` ni `window.confirm`; nada de fallos silenciosos; nada de estilos inline; nada de comentarios en español.
- No se agregan librerías fuera de `brain/04-arquitectura/stack.md` sin preguntar.

## Estructura (ADR-0017)

```
src/
├── main.jsx        <StrictMode> → <AuthContextProvider> → <BrowserRouter> → <App /> + <ToastContainer />
├── App.jsx         solo <Routes>
├── api/            <entidad>Api.js + httpClient.js (único lugar con fetch)
├── helpers/        validations.js
├── utils/          dates, money, seats (funciones puras)
└── components/
    ├── auth/           login/Login.jsx, register/Register.jsx, authContainer/AuthContainer.jsx, protected/Protected.jsx
    ├── <area>/         <nombreCamelCase>/<NombrePascal>.jsx (+ .test.jsx, .helpers.js, .data.js)
    ├── ui/             confirmModal/, pageNotFound/, entityForm/, entityCard/, entityGrid/, loadingState/, notifications.js
    ├── layout/         appLayout/, publicLayout/, sidebar/
    └── services/       auth/ (auth.context.jsx + AuthContextProvider.jsx), theme/ (opcional)
```

Un componente por archivo y por carpeta. Si un componente crece, se divide en `X.jsx`, `X.helpers.js` (JS puro) y `X.data.js` (por ejemplo, el estado inicial de un formulario).

## Datos y servidor (ADR-0010, ADR-0019)

```js
// src/api/genreApi.js: única capa que habla con el back
import { request } from "./httpClient";

export const getAllGenres = () => request("/genre", { errorMessage: "Error al obtener los géneros" });
export const addGenre = (genre) => request("/genre", { method: "POST", body: { name: genre.name }, errorMessage: "Error al crear el género" });
```

- `request()` pone la URL (`VITE_API_URL`) y el header `Authorization`, verifica `res.ok` y lanza un `Error` con el `detail` del ProblemDetails y `err.status` (por ejemplo, 409 = butaca tomada → recargar el mapa).
- La forma del JSON se adapta **solo** en `api/` (`mapXFromBackend` / `mapXToBackend`). Antes de usar un campo, se verifica en `brain/04-arquitectura/contrato-api.md`, y si hay dudas, en `backend/Application/DTOs`.
- El componente hace el pedido en el handler del evento, con `try / await / catch`, y deja ahí el `setState` y los toasts (§6):

```jsx
const handleAddGenre = async (newGenre) => {
    try {
        const created = await addGenre(newGenre);
        setGenres((prevGenres) => [created, ...prevGenres]);
        successToast("Género creado");
    } catch (error) {
        errorToast(error.message);
        throw error;
    }
};
```

- Traer datos al montar: `useEffect(() => { ... }, [])`, con limpieza (`ignore`) si el pedido depende de props. Si la lógica se repite, va en un custom hook (`useEntityCrud`, `useEntityList`, `useMovieShowtimes`).
- Las ABM se arman con `EntityForm` + `EntityCard` + `EntityGrid` + `useEntityCrud` y un archivo de campos (ADR-0011). Si al genérico le falta algo, se extiende el genérico.

## UI (ADR-0016)

- `Card`, `Form`, `FormGroup` / `Form.Group controlId`, `Form.Label`, `Form.Control`, `Form.Select`, `Form.Check`, `Row`, `Col`, `Button`, `Badge`, `Modal`, `Table`, `Spinner`, `Navbar` de react-bootstrap, y utilidades `mt-*`, `p-*`, `d-flex`, `shadow`, `border border-danger`…
- Errores de campo: `isInvalid` + `<Form.Control.Feedback type="invalid">`, foco en el primer campo con error (`useRef`). El error se limpia cuando el usuario vuelve a escribir.
- Íconos de `react-bootstrap-icons`, no emojis.
- `index.css` solo para lo que Bootstrap no resuelve (por ejemplo, el mapa de butacas).

## Feedback (ADR-0015)

- `successToast` / `errorToast` de `components/ui/notifications.js` en **cada** alta, edición, baja o falla.
- Antes de borrar o cancelar, `<ConfirmModal>` ("¿Desea eliminarlo?" con "Cancelar" / "Sí, deseo eliminarlo").
- Cada pantalla tiene estado de carga, de vacío y de error.

## Formularios (§5)

- Componentes controlados: `value` + `onChange={handleXxxChange}`, o `checked` + `event.target.checked`. Los inputs arrancan en `""` y los booleanos en `false`.
- `onSubmit` en el `<Form>` con `event.preventDefault()` primero.
- Un mismo formulario sirve para crear y editar (`isEditing`, por defecto `false`).
- Si el envío sale bien, se limpian los campos. Si falla, se conservan y se muestra el error.
- Validaciones generales en `helpers/validations.js` (email con regex + `.test()`, contraseña según ADR-0020). Las específicas de una entidad, en su archivo de campos.

## Ruteo y sesión (§7, §8, ADR-0014)

- `AuthContext` en `components/services/auth/`, consumido con `const { token, user, handleUserLogin, handleUserLogout } = useContext(AuthContext);`.
- El token va en `localStorage` con la key `"cinemapi-token"` y la expiración se revisa con `jwt-decode`.
- Rutas privadas: `<Route element={<Protected roles={[...]} />}>` sin path, con `<Outlet />` adentro. Sin sesión → `<Navigate to="/login" replace state={{ from }} />`.
- `path="*"` → `PageNotFound`. Navegación con `useNavigate` / `<Link>`, nunca con `window.location` para rutas internas. Rutas dinámicas con `useParams`.
- Roles: `ROLES` / `STAFF_ROLES` de `auth/roles.js` (`SuperAdmin`, `Admin`, `Client`). El front solo esconde; quien autoriza es la API.

## Accesibilidad

`controlId` o `htmlFor` en cada input, botones con texto o `aria-label`, `alt` en las imágenes.

## Antes de terminar

`npm run lint`, `npm run build` y `npm run test` en verde desde `frontend/`, la ruta probada a mano y la tarea del backlog actualizada (`brain/como-trabajar.md`). Después, "Ya verificado" y "Revisión rápida" para el PR y la tarea, según `brain/como-revisar.md`. La revisión rápida (1 a 4 pasos, 1 a 3 archivos) **se le muestra a la persona en el chat antes de mergear** (ADR-0023).
