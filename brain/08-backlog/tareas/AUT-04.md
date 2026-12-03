---
id: AUT-04
titulo: "Consumidores del contexto (layouts, perfil, ficha)"
epica: AUT
tipo: refactor
estado: pendiente
depende_de: [AUT-01]
orden: 15
archivos: ["frontend/src/components/Layout/Sidebar.jsx", "frontend/src/components/Layout/PublicLayout.jsx", "frontend/src/pages/Profile.jsx", "frontend/src/pages/MovieDetailPage.jsx", "frontend/src/App.jsx (HomeRedirect)"]
actualizado: 2026-11-30
---

# AUT-04 — Consumidores del contexto (layouts, perfil, ficha)

Épica: [[AUT]]

## Descripción

Todo lo que hoy usa `useSession()` pasa a `useContext(AuthContext)` con desestructuración (§8).

## Criterios de aceptación

- [ ] Ningún archivo importa `useSession` ni `session.js`.
- [ ] Perfil: al cambiar el nombre se actualiza el contexto, con un toast de éxito.
- [ ] Cerrar sesión (Sidebar y Navbar) usa `handleUserLogout`.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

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

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
