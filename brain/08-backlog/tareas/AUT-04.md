---
id: AUT-04
titulo: "Consumidores del contexto (layouts, perfil, ficha)"
epica: AUT
tipo: refactor
estado: en revision
depende_de: [AUT-01]
orden: 15
archivos: ["frontend/src/components/Layout/Sidebar.jsx", "frontend/src/components/Layout/PublicLayout.jsx", "frontend/src/pages/Profile.jsx", "frontend/src/pages/MovieDetailPage.jsx", "frontend/src/App.jsx (HomeRedirect)"]
actualizado: 2026-12-03
---

# AUT-04 — Consumidores del contexto (layouts, perfil, ficha)

Épica: [[AUT]]

## Descripción

Todo lo que hoy usa `useSession()` pasa a `useContext(AuthContext)` con desestructuración (§8).

## Criterios de aceptación

- [x] Ningún archivo importa `useSession` ni `session.js`.
- [x] Perfil: al cambiar el nombre se actualiza el contexto, con un toast de éxito.
- [x] Cerrar sesión (Sidebar y Navbar) usa `handleUserLogout`.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Layout/Sidebar.jsx`
- `frontend/src/components/Layout/PublicLayout.jsx`
- `frontend/src/pages/Profile.jsx`
- `frontend/src/pages/MovieDetailPage.jsx`
- `frontend/src/App.jsx (HomeRedirect)`

## Reglas

- [[catedra-frontend]] §8, §9

## Depende de

- [[AUT-01]]

## Cómo revisar

Se hizo en el mismo PR que [[AUT-01]]: "Notas leídas", "Ya verificado" y "Revisión rápida" están en esa nota.

## Notas

- Se hizo junto con [[AUT-01]] (decidido por Thiago el 2026-12-03). Si los consumidores seguían con `session.js` mientras el login usaba el contexto, había dos sesiones a la vez.
- Además de estos archivos pasaron al contexto `ProtectedRoute`, `Login` y `Register`, que siguen en [[AUT-02]] y [[AUT-03]] para el resto.
- El toast de éxito de Perfil ya estaba desde [[GEN-05]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/22
