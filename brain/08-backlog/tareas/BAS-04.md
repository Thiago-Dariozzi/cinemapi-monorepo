---
id: BAS-04
titulo: "PageNotFound para la ruta *"
epica: BAS
tipo: feature
estado: pendiente
depende_de: [BAS-01]
orden: 10
archivos: ["frontend/src/components/ui/pageNotFound/PageNotFound.jsx", "frontend/src/App.jsx"]
actualizado: 2026-11-30
---

# BAS-04 — PageNotFound para la ruta *

Épica: [[BAS]]

## Descripción

Hoy `*` redirige sin avisar. La cátedra pide un componente propio con un h2 y un botón para volver (§7).

## Criterios de aceptación

- [ ] `PageNotFound` con el h2 "¡Oops! La página solicitada no fue encontrada" y un botón que vuelve al inicio que corresponde (cartelera, o el panel según el rol).
- [ ] `<Route path="*" element={<PageNotFound />} />`; `/` sigue redirigiendo según el rol.
- [ ] Test de la ruta inexistente.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/ui/pageNotFound/PageNotFound.jsx`
- `frontend/src/App.jsx`

## Reglas

- [[catedra-frontend]] §7

## Depende de

- [[BAS-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
