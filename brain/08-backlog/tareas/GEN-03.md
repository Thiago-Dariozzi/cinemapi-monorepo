---
id: GEN-03
titulo: "EntityCard con Card, Badge y ConfirmModal"
epica: GEN
tipo: refactor
estado: pendiente
depende_de: [GEN-01, BAS-03]
orden: 20
archivos: ["frontend/src/components/common/EntityCard.jsx"]
actualizado: 2026-11-30
---

# GEN-03 — EntityCard con Card, Badge y ConfirmModal

Épica: [[GEN]]

## Descripción

Reescribir `EntityCard` con `Card`, `Badge` y `Button`, y confirmar las bajas con `ConfirmModal` en lugar de `window.confirm`.

## Criterios de aceptación

- [ ] Se mueve a `components/ui/entityCard/EntityCard.jsx`.
- [ ] Borrar y reactivar pasan por `ConfirmModal`.
- [ ] `handleStartEdit` / `handleCancelEdit` en lugar de `startEditing` / `cancelEditing` (convención `handleXxx`).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/EntityCard.jsx`

## Reglas

- [[catedra-frontend]] §4, §11
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[GEN-01]]
- [[BAS-03]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
