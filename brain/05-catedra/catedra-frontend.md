---
tipo: catedra
descripcion: Apuntes oficiales de la cátedra de frontend (Proyecto de Laboratorio, UA 2026). Copia literal del CLAUDE.md que compartió el profesor. Fuente de verdad para el front y el mobile.
fuente: CLAUDE.md entregado por la cátedra (subido el 2026-11-30)
actualizado: 2026-11-30
---

> **No editar el cuerpo de esta nota.** Es la copia literal de los apuntes de la cátedra. Si el proyecto se aparta de algo, se registra en un ADR (ver [[indice-decisiones]]), no acá.
> Dónde el proyecto se aparta a propósito: [[0010-front-capa-api-separada]] (las llamadas van en `src/api/` y no en `X.services.js`), [[0019-front-services-async-await]] y [[0011-front-componentes-genericos]].

# CLAUDE.md — Proyecto de Laboratorio (Frontend) · Universidad Austral 2026

> Contexto para Claude Code. Este proyecto es para la materia **Proyecto de Laboratorio** de la
> Tecnicatura Universitaria en Programación (TUP), Universidad Austral – Sede Rosario.
> El profesor de frontend es **Gabriel Golzman** (full stack en React, .NET y PostgreSQL).
> Todo lo que sigue sale de los apuntes oficiales de la cátedra (unidades U1.0 a U5.2), el programa
> analítico y el código de ejemplo que comparte el profesor. **Seguí estas convenciones al escribir
> código: el profesor corrige según la forma en que enseña.**

---

## 1. Reglas generales para Claude Code

- Respondé y explicá en **español**. Los identificadores de código van en **inglés** (`books`, `handleAddBook`, `BookItem`) y los textos visibles para el usuario en **español** ("Agregar lectura", "Iniciar sesión", "Cerrar sesión").
- Usá **JavaScript, no TypeScript** (`.jsx` / `.js`).
- Usá solo **componentes funcionales con arrow functions**. Nada de class components.
- No agregues librerías por fuera del stack de la cátedra (sección 2) sin preguntar primero.
- Trabajá de forma incremental y explicá el *por qué* de cada cambio, como en los apuntes. El profesor valora el código **prolijo, legible, reutilizable y fácil de testear**.
- Antes de escribir lógica nueva, fijate si ya existe un componente, un service o un helper que la resuelva.

---

## 2. Stack y herramientas de la cátedra

| Área | Herramienta |
|---|---|
| Crear el proyecto | `npm create vite@latest` → **React + JavaScript** (dev server en `localhost:5173`) |
| Estilos | **Bootstrap 5** + **react-bootstrap** (`npm i react-bootstrap bootstrap`) con el CSS de Bootstrap linkeado en `index.html` |
| Íconos | `react-bootstrap-icons` (por ej. `Star` / `StarFill` para el rating) |
| Ruteo | **react-router** (`npm i react-router`): `BrowserRouter`, `Routes`, `Route`, `Navigate`, `Outlet`, `useNavigate`, `useLocation`, `useParams` |
| Notificaciones | **react-toastify** (`npm i --save react-toastify`) con un `ToastContainer` en la raíz |
| Pedidos HTTP | `fetch` nativo (el programa también menciona axios, pero los apuntes usan `fetch`) |
| Auth | JWT guardado en `localStorage`; `jwt-decode` en el cliente para chequear la expiración |
| Probar la API | **Bruno** (o Postman) |
| Mobile | **React Native con Expo** (`npx create-expo-app --template blank <nombre>`), sin TypeScript |
| Navegación mobile | **React Navigation**: `@react-navigation/native` + `@react-navigation/bottom-tabs` |
| UI mobile | `react-native-paper` (Card, TextInput) e íconos de `@expo/vector-icons` (Ionicons) |
| Backend de la materia | Java / **Spring Boot** (API REST). *Ojo:* algunos apuntes de front muestran un servidor Node/Express de ejemplo (`index.js`, `auth.routes.js`, `bcrypt`, `jsonwebtoken`); adaptá los endpoints al backend real del proyecto. |

**ESLint:** la cátedra recomienda desactivar prop-types en `eslint.config.js`:

```js
'react/prop-types': 'off',
```

---

## 3. Estructura de carpetas

```
src/
├── main.jsx               # raíz: providers (Auth, Theme), BrowserRouter
├── App.jsx                # componente raíz: rutas
├── index.css
└── components/
    ├── auth/              # login, register, AuthContainer, auth.services.js (validaciones del cliente)
    ├── library/           # lógica de negocio (también puede llamarse books/ o biz/)
    │   ├── dashboard/
    │   ├── books/
    │   ├── bookItem/
    │   ├── bookForm/
    │   ├── bookDetails/
    │   └── bookSearch/
    ├── ui/  (o shared/)   # componentes reutilizables: modales, PageNotFound, ToggleTheme, etc.
    └── services/
        ├── auth/          # auth.context.jsx + AuthContextProvider.jsx
        └── theme/         # theme.context.jsx + ThemeContextProvider.jsx
```

Reglas:
- **Cada componente va en su propia carpeta, nombrada en camelCase** (`bookItem/`), y el archivo en **PascalCase** (`BookItem.jsx`).
- `App` se queda en `src/` porque es el componente raíz.
- Organizá `components/` **por área** (negocio vs. auth vs. ui/shared).
- Cuando un componente crece, la cátedra sugiere separarlo en archivos:
  - `Dashboard.jsx` → todo lo de React (estado, hooks, handlers, JSX)
  - `Dashboard.css` / `.scss` → estilos
  - `Dashboard.helpers.js` → funciones de JS puro, sin React
  - `Dashboard.services.js` → llamadas al servidor
  - `Dashboard.data.js` → datos auxiliares (por ej., el estado inicial de un formulario)
- Validaciones generales en `helpers/validations.js`; los toasts en un archivo común `notifications.js`.
- Variables de entorno en `.env.local` (queda en el `.gitignore`). En Vite **tienen que empezar con `VITE_`**, por ejemplo `VITE_BASE_URL_SERVER`, y se leen con `import.meta.env`. Nunca hardcodees la URL del servidor en los services.

---

## 4. Estilo de código (tomado del código del profesor)

Ejemplo representativo (versión del Login que comparte la cátedra):

```jsx
import { useState } from "react";
import { Button, Card, Col, Form, FormGroup, Row } from "react-bootstrap";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleEmailChange = (event) => {
        setEmail(event.target.value)
    }

    const handlePasswordChange = (event) => {
        setPassword(event.target.value)
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        // ...
    }

    return (
        <Card className="mt-5 mx-3 p-3 px-5 shadow">
            <Card.Body>
                <Row className="mb-2">
                    <h5>¡Bienvenidos a Books Champion!</h5>
                </Row>
                <Form onSubmit={handleSubmit}>
                    <FormGroup className="mb-4">
                        <Form.Control
                            type="email"
                            required
                            placeholder="Ingresar email"
                            onChange={handleEmailChange}
                            value={email} />
                    </FormGroup>
                    {/* ... */}
                    <Row>
                        <Col />
                        <Col md={6} className="d-flex justify-content-end">
                            <Button variant="secondary" type="submit">
                                Iniciar sesión
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default Login;
```

Convenciones:
- Componente = `const Nombre = (props) => { ... }` y **`export default Nombre;` al final del archivo**.
- Indentación de 4 espacios, comillas dobles, punto y coma.
- **Desestructurá las props en la firma**: `const BookItem = ({ title, author, rating, onBookSelected }) => {`.
- Estado: `const [value, setValue] = useState(inicial)`; el setter siempre es `set` + nombre.
- Los manejadores de eventos se llaman **`handleXxx`** (`handleAddBook`, `handleDeleteBook`, `handleLogin`).
- Las props que reciben callbacks del padre se llaman **`onXxx`** (`onBookAdded`, `onBookSaved`, `onDelete`, `onLogin`).
- En el JSX se pasa la **referencia** a la función, sin paréntesis: `onClick={handleClick}`.
- **Sacá la lógica del JSX**: movela a variables o funciones arriba del `return`.
- El JSX devuelto tiene **un solo elemento raíz**.
- Usá clases utilitarias de Bootstrap (`mt-*`, `mx-*`, `p-*`, `shadow`, `d-flex`, `justify-content-*`, `flex-wrap`, `border border-danger`) y componentes de react-bootstrap (`Card`, `Form`, `FormGroup`, `Row`, `Col`, `Button`, `Badge`, `Modal`) en lugar de CSS propio, siempre que se pueda.
- Composición: usá `children` para los componentes "cáscara" (layouts, `AuthContainer`, botones con texto variable).

---

## 5. Estado, formularios y listas

- Usá **componentes controlados**: cada input con su `useState`, `onChange={handleXxxChange}` y `value={estado}` (*two-way binding*). En un switch/checkbox se usa `checked` y `event.target.checked`. Los inputs se inicializan en `""` (siempre devuelven strings); los booleanos, en `false`.
- `useRef` solo cuando hace falta tocar el DOM (por ej., `emailRef.current.focus()`). React recomienda componentes controlados.
- Usá `onSubmit` en el `<Form>`, no `onClick` en el botón, y llamá a `event.preventDefault()` primero.
- Después de un submit exitoso, limpiá los inputs llamando a los setters con `""`.
- **De hijo a padre:** el padre pasa una función por props (`onBookAdded={handleBookAdded}`) y el hijo la invoca con los datos.
- **Si el nuevo estado depende del anterior, usá un callback:** `setBooks(prevBooks => [newBook, ...prevBooks])`.
- Listas con `.map()` y una **`key` única (el `id`)**. Nunca uses el índice del arreglo como key.
- Renderizado condicional: **ternario** (`cond ? <A/> : <B/>`) o **`&&`**. En el JSX no van `if`, `for` ni `while`.
- Encadenamiento opcional para datos que pueden faltar: `book?.title`, `rating?.length`.
- Para filtrar, ordenar o transformar datos, preferí las funciones de arreglo (`map`, `filter`, `reduce`, `sort`, `find`) y el spread para copiar sin mutar.

---

## 6. Efectos y comunicación con el servidor

- `useEffect(() => { ... }, [])` (arreglo vacío) es el caso principal: traer datos una sola vez al montar.
- **Nunca** uses `useEffect` sin arreglo de dependencias. Usá dependencias con cuidado, porque pueden causar re-renders infinitos o pedidos de más (ver *"You might not need an effect"*).
- **Si el efecto está atado a un evento, va dentro del handler, no en un `useEffect`.** Ejemplo: el POST de un libro va en `handleBookAdded`.
- Formato del `fetch`:

```js
fetch(`${baseUrl}/books`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`   // en rutas protegidas; ajustá el formato al backend
    },
    body: JSON.stringify(newBook)
})
```

- **Manejo de errores:** verificá `res.ok`. Si no está ok, convertí la respuesta y hacé `throw` de un error con el mensaje para que lo agarre el `catch`, y mostralo con un toast de error. Hacé esto en **todas** las llamadas al servidor.
- **Patrón de services:** las funciones de `X.services.js` reciben los parámetros del pedido más dos callbacks, **`onSuccess` y `onError`**. Los `setState` y los toasts quedan en el componente, porque son de React.
- **Siempre dale feedback al usuario** (heurística #1 de Nielsen, "visibilidad del estado del sistema"): toast de éxito al crear, editar o eliminar, y toast de error cuando algo falla. Nada de fallos silenciosos.
- Para los mensajes, usá helpers de `notifications.js` (por ej., `successToast(msg)`, `errorToast(msg)`) en lugar de `alert`.
- Un mismo formulario sirve para crear y editar (`BookForm` con una prop `isEditing`, por defecto `false`, y la entidad precargada con `value={book?.title}`).

---

## 7. Ruteo (react-router)

- `BrowserRouter` envuelve toda la app.
- Rutas públicas: `/login`, `/register`. Las rutas privadas van **anidadas** dentro de un `<Route>` sin path que renderiza `Protected`.
- `Protected`: si no hay token válido (que exista y no esté vencido, revisado con `jwt-decode`), hace `<Navigate to="/login" replace />`. Si lo hay, devuelve `<Outlet />`.
- Ruta `"*"` → componente propio **`PageNotFound`** con un h2 ("¡Oops! La página solicitada no fue encontrada") y un botón para volver al login.
- Rutas relativas: `/library/*` renderiza `Dashboard`, que define sus propias subrutas (`/library/add-book`, `/library/:id`).
- Navegación programática con `useNavigate`. Usá `replace` cuando corresponda, para no acumular paths.
- Rutas dinámicas con `:id`. Podés pasar datos extra con `navigate(path, { state: { book } })` y leerlos con `useLocation()`.

---

## 8. Autenticación y validaciones

- Login y Register comparten el layout a través de un componente `AuthContainer` (composición con `children`).
- Cuando el login es exitoso, el token se guarda en `localStorage` con la key **`"book-champions-token"`** (adaptala al nombre del proyecto). En el logout se borra.
- **`AuthContext`** (`services/auth/`): el proveedor tiene el token en el estado y expone `handleUserLogin` y `handleUserLogout`. Se consume con `useContext` y desestructuración.
- **Validá en ambas capas** (cliente y servidor). En el cliente, las validaciones van en `auth.services.js` y se muestran con `errorToast`.
  - `username`: alfanumérico, obligatorio, máximo 13 caracteres.
  - `email`: obligatorio y con formato de email (regex + `.test()`).
  - `password`: obligatorio, más de 7 caracteres, con al menos una mayúscula y una minúscula (algunos apuntes también piden un número).
- Errores de campo: borde rojo con `border border-danger`, foco en el campo vacío y un texto que explique qué falta. El error se limpia cuando el usuario vuelve a escribir.
- Nunca guardes secretos en el cliente. El `Access-Control-Allow-Origin: *` es solo para desarrollo.

---

## 9. Context y custom hooks

- Usá Context para evitar el *props drilling*. Cada contexto lleva dos archivos: `x.context.jsx` (crea y exporta el contexto) y `XContextProvider.jsx` (el componente proveedor, con `value` como objeto).
- Contextos que se usan en la cátedra: **Auth** (token) y **Theme** (`"light"` / `"dark"` + `toggleTheme`, con un componente `ToggleTheme`).
- Los custom hooks empiezan con **`use`** y extraen solo lógica reutilizable (ejemplo de la cátedra: `useTranslate`, con un diccionario por idioma).

---

## 10. React Native (unidad 5)

- Expo con template `blank`. Se prueba con **Expo Go en el celular propio** (lo que recomienda la cátedra) o con un emulador de Android Studio.
- No existen `div` ni `p`: se usan `View` y `Text`. Todo texto tiene que ir dentro de `<Text>`.
- Los estilos se hacen con **`StyleSheet.create({...})`**, no inline. `View` ya trae flexbox. `Button` no acepta `style`, así que se envuelve en un `View`.
- `TextInput` usa `onChangeText`, y `Button` usa `onPress` (no `onClick`).
- Para listas dinámicas, **`FlatList`** (`data`, `renderItem`, `keyExtractor`) en lugar de `ScrollView`. `ScrollView` queda solo para contenido acotado.
- Interacciones con `Pressable` (con `android_ripple={{ color }}`), no con Touchable*.
- `Modal` con `visible` y `animationType`.
- Las pantallas van en una carpeta `screens/`. La navegación es `NavigationContainer` + bottom tabs (`createBottomTabNavigator` **fuera** del componente) y los íconos se definen con `tabBarIcon` (Ionicons).
- Separá el código en componentes (por ej., `ReadingInput` y `ReadingList`), igual que en web.

---

## 11. Proyecto de referencia de la cátedra: "Books Champion"

Es la app que se construye a lo largo de los apuntes y conviene tomarla como modelo de nombres y estructura.
- Entidad `book`: `{ id, title, author, rating, pageCount, imageUrl, available, summary }`.
- Componentes: `App`, `Dashboard`, `Books`, `BookItem` (Card de react-bootstrap con imagen, Badge "Disponible"/"Reservado" y estrellas de rating), `BookForm` (antes `NewBook`), `BookDetails`, `BookSearch`, `Login`, `Register`, `AuthContainer`, `Protected`, `PageNotFound`, `ToggleTheme`, un modal de confirmación para eliminar ("¿Desea eliminarlo?" con "Cancelar" / "Sí, deseo eliminarlo").
- Versión mobile: `book-champions-mobile`, con tabs para Listado de libros, Mis libros y Perfil.

---

## 12. Temario (programa analítico)

1. POO y Java. Qué es React. JS moderno: `let`/`const`, arrow functions, clases, spread/rest, destructuring, `map`/`filter`/`reduce`.
2. Patrones de diseño (Template Method, Cadena de Responsabilidad, Proxy, Flyweight, Fachada). Componentes, JSX, props, composición, one-way data binding, Virtual DOM.
3. Spring Boot (proyecto, POM, dependencias, paquetes). State (`useState`), eventos, two-way binding, listas y renderizado condicional.
4. ORM y persistencia (H2/MySQL/MongoDB, CRUD). Formularios y pedidos al servidor: `useEffect`, `useRef`, autenticación, validación, componentes controlados y no controlados, fetch/axios, promesas y async/await.
5. API REST (Postman, JSON, MVC, DTO, ResponseEntity, inyección de dependencias, HQL). HOC, Context/`useContext`, `useCallback`, `useMemo`, custom hooks, ruteo con roles y rutas dinámicas, deployment.

---

## 13. Qué evitar (errores que la cátedra marca)

- TypeScript, class components, prop-types.
- El índice del arreglo como `key`.
- `useEffect` para lógica que depende de un evento, o `useEffect` sin arreglo de dependencias.
- Lógica pesada dentro del JSX.
- Mutar el estado directamente o asignarle valores a variables comunes esperando que se re-renderice.
- Pedidos al servidor sin manejo de errores o sin feedback al usuario.
- URLs del servidor hardcodeadas (usá variables de entorno).
- `alert()` en código final (usá toasts).
- Mezclar todos los componentes en el mismo nivel de `components/`.

---

## Referencias oficiales de la cátedra

- React: https://react.dev · Vite: https://vitejs.dev
- React-Bootstrap: https://react-bootstrap.netlify.app · Bootstrap 5: https://getbootstrap.com
- React Router: https://reactrouter.com
- React Toastify: https://fkhadra.github.io/react-toastify/introduction/
- You might not need an effect: https://react.dev/learn/you-might-not-need-an-effect
- MDN JavaScript: https://developer.mozilla.org/es/docs/Web/JavaScript
- React Native: https://reactnative.dev/docs/components-and-apis · Expo icons: https://docs.expo.dev/guides/icons/
- React Native Paper: https://callstack.github.io/react-native-paper/
- Spring Boot REST: https://spring.io/guides/gs/rest-service
