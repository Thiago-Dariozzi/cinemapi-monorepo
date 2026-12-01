---
id: PAG-07
titulo: "Layouts sin lazy ni clase, con íconos de react-bootstrap-icons"
epica: PAG
tipo: refactor
estado: pendiente
depende_de: [AUT-04, BAS-04]
orden: 35
archivos: ["frontend/src/components/Layout/*", "frontend/src/components/common/RouteErrorBoundary.jsx", "frontend/src/components/routes/LegacyMovieRedirect.jsx", "frontend/src/App.jsx", "frontend/src/auth/roles.js"]
actualizado: 2026-11-30
---

# PAG-07 — Layouts sin lazy ni clase, con íconos de react-bootstrap-icons

Épica: [[PAG]]

## Descripción

Sacar `React.lazy`, `LazyOutlet` y `RouteErrorBoundary` (clase) ([[0018-front-sin-lazy-ni-error-boundary-de-clase]]); íconos de `react-bootstrap-icons` en lugar de emojis; `<main>` una sola vez.

## Criterios de aceptación

- [ ] Ningún class component en el proyecto.
- [ ] `react-bootstrap-icons` instalado (previa confirmación) y usado en el Sidebar y la Navbar.
- [ ] Etiquetas de rol en español (`ROLE_LABELS`: "Superadministrador", "Administrador", "Cliente").
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Layout/*`
- `frontend/src/components/common/RouteErrorBoundary.jsx`
- `frontend/src/components/routes/LegacyMovieRedirect.jsx`
- `frontend/src/App.jsx`
- `frontend/src/auth/roles.js`

## Reglas

- [[catedra-frontend]] §1, §2, §13
- [[0018-front-sin-lazy-ni-error-boundary-de-clase]]

## Depende de

- [[AUT-04]]
- [[BAS-04]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
