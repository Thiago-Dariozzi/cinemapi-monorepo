---
id: AUT-03
titulo: "AuthContainer + Login y Register"
epica: AUT
tipo: refactor
estado: en revision
depende_de: [AUT-01, GEN-02]
orden: 14
archivos: ["frontend/src/components/auth/login/Login.jsx", "frontend/src/components/auth/register/Register.jsx", "frontend/src/components/auth/login/Login.test.jsx", "frontend/src/components/auth/authContainer/AuthContainer.jsx"]
actualizado: 2026-12-04
---

# AUT-03 — AuthContainer + Login y Register

Épica: [[AUT]]

## Descripción

Login y Register comparten el layout a través de `AuthContainer` con `children` (§8). Hoy repiten el mismo markup.

## Criterios de aceptación

- [x] `AuthContainer` (Card de react-bootstrap) recibe `children`.
- [x] `Login` y `Register` en `components/auth/login/` y `components/auth/register/`; usan `handleUserLogin` del contexto.
- [x] Los errores de las credenciales se muestran (toast o mensaje en el formulario) y los campos no se borran.
- [x] Sin emoji en el título (ícono de `react-bootstrap-icons` si hace falta).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/auth/Login.jsx` → `frontend/src/components/auth/login/Login.jsx`
- `frontend/src/auth/Register.jsx` → `frontend/src/components/auth/register/Register.jsx` (+ `Register.test.jsx`, nuevo)
- `frontend/src/auth/Login.test.jsx` → `frontend/src/components/auth/login/Login.test.jsx`
- `frontend/src/components/auth/authContainer/AuthContainer.jsx` (+ test), nuevo
- `frontend/src/components/ui/entityForm/EntityForm.jsx`: prop `plain`
- `frontend/src/index.css`: sin `.auth-page*`

## Reglas

- [[catedra-frontend]] §4, §8

## Depende de

- [[AUT-01]]
- [[GEN-02]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/AUT-03.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/catedra-frontend.md` (§4, §8)
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md`
- `brain/01-producto/pantallas-por-rol.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 118/118 (7 nuevos: título y link en Login, contraseña conservada tras el error, `Register` con 4 casos, `AuthContainer` y `EntityForm` con `plain`).
- Con Playwright contra la API real (1280 px y 390 px):
  - `/login` con una contraseña incorrecta: toast "Email o contraseña incorrectos." y el email y la contraseña siguen escritos;
  - "Registrate" lleva a `/registro`; una cuenta nueva entra y queda en `/cartelera`;
  - sin sesión, `/panel/mis-entradas` → `/login` → al ingresar vuelve a "Mis entradas";
  - en el celular la Card ocupa el ancho sin scroll horizontal. Sin errores en la consola.
- No verificado: el aviso "Tu sesión venció" en el navegador (hace falta esperar a que venza un token); lo cubren los tests de `AuthContextProvider`.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/login` | Ingresar con una contraseña incorrecta | Toast rojo con el error y lo escrito sigue ahí |
| 2 | `/login` → "Registrate" | Crear una cuenta nueva | Entra y queda en la cartelera |
| 3 | `/login` en el celular (o ventana angosta) | Mirar la pantalla | Una Card con "CinemAPI" (ícono, sin emoji), el formulario y los links |

Mirar en el código:

- `frontend/src/components/auth/authContainer/AuthContainer.jsx`: la `Card` que comparten, con `children`.
- `frontend/src/components/auth/login/Login.jsx`: usa `AuthContainer` y `EntityForm plain`.
- `frontend/src/components/ui/entityForm/EntityForm.jsx`: la prop `plain`.

## Notas

- `EntityForm` ya arma su propia `Card` ([[GEN-02]]). Para no poner una `Card` adentro de otra, se le sumó la prop `plain` (por defecto `false`): sin ella, el formulario se ve igual que antes en todas las ABM. Así se extiende el genérico en lugar de escribir otro formulario ([[0011-front-componentes-genericos]]).
- Los errores de credenciales ya salían en un toast de `EntityForm`, que no borra los campos si falla. Ahora un test lo verifica también para la contraseña y para el registro.
- Los avisos de sesión vencida y de `state.notice` pasan de `<p className="msg-...">` a `Alert` de react-bootstrap.
- `authFields.js` y `roles.js` siguen en `src/auth/`: los usa también `Profile`.
- Esta rama sale de la de [[AUT-02]] (las dos tocan `App.jsx`): se mergea después de #37.
- PR: [#38](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/38)
