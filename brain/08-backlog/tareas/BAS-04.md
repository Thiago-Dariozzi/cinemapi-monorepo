---
id: BAS-04
titulo: "PageNotFound para la ruta *"
epica: BAS
tipo: feature
estado: en revision
depende_de: [BAS-01]
orden: 10
archivos: ["frontend/src/components/ui/pageNotFound/PageNotFound.jsx", "frontend/src/App.jsx"]
actualizado: 2026-12-03
---

# BAS-04 — PageNotFound para la ruta *

Épica: [[BAS]]

## Descripción

Hoy `*` redirige sin avisar. La cátedra pide un componente propio con un h2 y un botón para volver (§7).

## Criterios de aceptación

- [x] `PageNotFound` con el h2 "¡Oops! La página solicitada no fue encontrada" y un botón que vuelve al inicio que corresponde (cartelera, o el panel según el rol).
- [x] `<Route path="*" element={<PageNotFound />} />`; `/` sigue redirigiendo según el rol.
- [x] Test de la ruta inexistente.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/ui/pageNotFound/PageNotFound.jsx`
- `frontend/src/App.jsx`

## Reglas

- [[catedra-frontend]] §7

## Depende de

- [[BAS-01]]

## Cómo revisar

Se hizo en el mismo PR que [[PAG-07]]: "Notas leídas", "Ya verificado" y "Revisión rápida" están en esa nota.

## Notas

- Se hizo junto con [[PAG-07]] (lo decidió Thiago el 2026-12-03).
- `PageNotFound` es una `Card` de react-bootstrap con el h2 de la cátedra y un `Button` que lleva a `homePathFor(rol)`: sin sesión va a `/cartelera`. Lee el usuario del `AuthContext`.
- El test renderiza `App` entero, así también comprueba que `*` apunta a `PageNotFound`.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/23
