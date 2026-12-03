---
id: AUT-02
titulo: "Protected con Outlet y rutas privadas anidadas"
epica: AUT
tipo: refactor
estado: pendiente
depende_de: [AUT-01]
orden: 13
archivos: ["frontend/src/auth/ProtectedRoute.jsx", "frontend/src/auth/ProtectedRoute.test.jsx", "frontend/src/App.jsx"]
actualizado: 2026-11-30
---

# AUT-02 — Protected con Outlet y rutas privadas anidadas

Épica: [[AUT]]

## Descripción

La cátedra protege las rutas con un `<Route>` sin path cuyo elemento devuelve `<Outlet />` o `<Navigate to="/login" replace />` (§7).

## Criterios de aceptación

- [ ] `components/auth/protected/Protected.jsx` con la prop `roles` opcional: sin sesión → `/login` con `state.from`; con un rol sin permiso → su home.
- [ ] `App.jsx`: `/admin/*` y `/panel/*` anidadas en `<Route element={<Protected roles={...} />}>`.
- [ ] Los tests de rutas por rol siguen pasando (adaptados al provider).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/auth/ProtectedRoute.jsx`
- `frontend/src/auth/ProtectedRoute.test.jsx`
- `frontend/src/App.jsx`

## Reglas

- [[catedra-frontend]] §7

## Depende de

- [[AUT-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
