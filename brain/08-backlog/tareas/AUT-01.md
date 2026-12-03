---
id: AUT-01
titulo: "AuthContext con jwt-decode"
epica: AUT
tipo: refactor
estado: pendiente
depende_de: [BAS-01]
orden: 12
archivos: ["frontend/src/components/services/auth/auth.context.jsx", "frontend/src/components/services/auth/AuthContextProvider.jsx", "frontend/src/auth/session.js", "frontend/src/hooks/useSession.js", "frontend/src/main.jsx", "frontend/src/api/httpClient.js"]
actualizado: 2026-11-30
---

# AUT-01 — AuthContext con jwt-decode

Épica: [[AUT]]

## Descripción

Reemplazar el store externo por el Context que enseña la cátedra ([[0014-front-auth-con-context-y-jwt-decode]]).

## Criterios de aceptación

- [ ] `auth.context.jsx` crea y exporta el contexto; `AuthContextProvider.jsx` guarda el token en el estado y expone `{ token, user, isAuthenticated, handleUserLogin, handleUserLogout }`.
- [ ] El token se guarda en `localStorage` con `"cinemapi-token"` y la expiración se revisa con `jwt-decode` (`npm install jwt-decode`, previa confirmación).
- [ ] `httpClient` recibe el token por `configureHttpClient`, y un 401 llama a `handleUserLogout`.
- [ ] Se mantienen: la sesión vencida avisa en el login ("Tu sesión venció") y el logout en otra pestaña se refleja (evento `storage`).
- [ ] `session.js` y `useSession.js` desaparecen (o quedan sin uso y se borran en AUT-04).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/services/auth/auth.context.jsx`
- `frontend/src/components/services/auth/AuthContextProvider.jsx`
- `frontend/src/auth/session.js`
- `frontend/src/hooks/useSession.js`
- `frontend/src/main.jsx`
- `frontend/src/api/httpClient.js`

## Reglas

- [[catedra-frontend]] §2, §8, §9
- [[0014-front-auth-con-context-y-jwt-decode]]
- [[react-oficial]] (Context)

## Depende de

- [[BAS-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
