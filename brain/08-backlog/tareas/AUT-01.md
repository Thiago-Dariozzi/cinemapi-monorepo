---
id: AUT-01
titulo: "AuthContext con jwt-decode"
epica: AUT
tipo: refactor
estado: en revision
depende_de: [BAS-01]
orden: 12
archivos: ["frontend/src/components/services/auth/auth.context.jsx", "frontend/src/components/services/auth/AuthContextProvider.jsx", "frontend/src/auth/session.js", "frontend/src/hooks/useSession.js", "frontend/src/main.jsx", "frontend/src/api/httpClient.js"]
actualizado: 2026-12-03
---

# AUT-01 — AuthContext con jwt-decode

Épica: [[AUT]]

## Descripción

Reemplazar el store externo por el Context que enseña la cátedra ([[0014-front-auth-con-context-y-jwt-decode]]).

## Criterios de aceptación

- [x] `auth.context.jsx` crea y exporta el contexto; `AuthContextProvider.jsx` guarda el token en el estado y expone `{ token, user, isAuthenticated, handleUserLogin, handleUserLogout }`.
- [x] El token se guarda en `localStorage` con `"cinemapi-token"` y la expiración se revisa con `jwt-decode` (`npm install jwt-decode`, previa confirmación).
- [x] `httpClient` recibe el token por `configureHttpClient`, y un 401 llama a `handleUserLogout`.
- [x] Se mantienen: la sesión vencida avisa en el login ("Tu sesión venció") y el logout en otra pestaña se refleja (evento `storage`).
- [x] `session.js` y `useSession.js` desaparecen (o quedan sin uso y se borran en AUT-04).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/services/auth/auth.context.jsx`
- `frontend/src/components/services/auth/AuthContextProvider.jsx`
- `frontend/src/auth/session.js` (borrado)
- `frontend/src/hooks/useSession.js` (borrado)
- `frontend/src/main.jsx`
- `frontend/src/api/httpClient.js` (sin cambios: el provider lo configura)
- Además: `api/authApi.js` y los consumidores de [[AUT-04]] (ver Notas).

## Reglas

- [[catedra-frontend]] §2, §8, §9
- [[0014-front-auth-con-context-y-jwt-decode]]
- [[react-oficial]] (Context)

## Depende de

- [[BAS-01]]

## Cómo revisar

**Notas leídas:** [[AUT-01]], [[AUT-02]], [[AUT-03]] y [[AUT-04]] (para el alcance), [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[0014-front-auth-con-context-y-jwt-decode]], [[catedra-frontend]] §2, §7, §8 y §9, [[react-oficial]], [[como-revisar]], [[frontend]], [[testing-frontend]], [[stack]], [[contrato-api]] y las del hook ([[README]], [[indice-decisiones]], [[preguntas-abiertas]]).

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde: 77 tests (antes eran 70).
  - Son 6 nuevos de `AuthContextProvider` y uno de login exitoso.
  - `ProtectedRoute` y `Login` ahora renderizan con el provider y un token de prueba.
- Contra la API real, con SQL Server de Linux y Playwright, sin errores en la consola:
  - el login de un admin lleva a `/admin/peliculas` y el sidebar muestra "Admin Demo". En `localStorage` solo queda `cinemapi-token`;
  - con F5 la sesión sigue;
  - cerrar sesión en una pestaña también la cierra en la otra, y las dos van a `/login`;
  - el cambio de nombre en Mi perfil se ve enseguida en la navbar (y se volvió al nombre original);
  - con un token de firma inválida, el 401 del back cierra la sesión y el login muestra "Tu sesión venció";
  - "Comprar" sin sesión lleva al login con el aviso, y después del login vuelve a la película y al día elegidos;
  - el registro de un cliente nuevo entra directo, con su nombre en la navbar.
- **No verificado** a mano: el cierre de sesión cuando vencen las 8 h del token (lo cubre un test con timers falsos).

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/login` | Entrar como admin y recargar con F5 | Sigue en el panel. En DevTools → Application → Local Storage solo está `cinemapi-token` |
| 2 | Dos pestañas en `/admin/generos` | Cerrar sesión en una | Las dos quedan en `/login` |
| 3 | DevTools → Local Storage | Cambiar la última letra de `cinemapi-token` y entrar a `/admin/ventas` | Vuelve al login con "Tu sesión venció. Volvé a ingresar." |

Mirar en el código:

- `frontend/src/components/services/auth/AuthContextProvider.jsx`: el token en el estado, `jwt-decode`, el vencimiento y `configureHttpClient`.
- `frontend/src/auth/Login.jsx`: `handleLogin` pide el token y llama a `handleUserLogin`.

## Notas

- **Alcance** (lo decidió Thiago el 2026-12-03): si los consumidores seguían con `session.js`, iba a haber dos sesiones a la vez y el login se rompía. Por eso los 8 archivos que leían la sesión pasan al contexto en este PR, y [[AUT-04]] se cierra junto con esta tarea. [[AUT-02]] (`Protected` con `Outlet`) y [[AUT-03]] (`AuthContainer`) siguen aparte: `ProtectedRoute`, `Login` y `Register` solo cambiaron de dónde leen la sesión.
- **Los datos del usuario salen del token:** `sub`, `name`, `email`, `role` y `exp`. `login` y `register` de `api/authApi.js` devuelven solo el token, y se borró el mapeo del resto de la respuesta, que ya no se usaba.
- **Nombre en Perfil** (decidido por Thiago): `handleUserNameChange` cambia el nombre en el contexto y se ve enseguida. Después de F5 vuelve el nombre del token hasta el próximo login, porque `PUT /api/auth/me` no devuelve un token nuevo. Así se guarda solo el token, como dice [[0014-front-auth-con-context-y-jwt-decode]].
- **Token en los pedidos:** el provider configura `httpClient` en un `useLayoutEffect`. Corre antes que los efectos de los hijos, así sus primeros pedidos ya llevan el token. Un 401 cierra la sesión y avisa "Tu sesión venció" solo si había token.
- **El contexto también expone:**
  - `isSessionExpired`, para el aviso del login;
  - `handleUserNameChange`, para Perfil.
- **Tests:** `src/test/fakeToken.js` arma un JWT de prueba sin firma válida, que alcanza para `jwt-decode`.
- **Fuera de alcance:** `httpClient` todavía tiene una URL por defecto. Eso lo saca [[CIE-01]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/22
