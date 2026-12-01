---
id: GEN-05
titulo: "Hooks de datos con toasts (sin fallos silenciosos)"
epica: GEN
tipo: refactor
estado: pendiente
depende_de: [BAS-02]
orden: 22
archivos: ["frontend/src/hooks/useEntityCrud.js", "frontend/src/hooks/useEntityList.js", "frontend/src/hooks/useAsyncData.js", "frontend/src/hooks/usePurchaseList.js"]
actualizado: 2026-11-30
---

# GEN-05 — Hooks de datos con toasts (sin fallos silenciosos)

Épica: [[GEN]]

## Descripción

Hoy `useEntityList` solo hace `console.error` (falla en silencio) y `useEntityCrud` tiene estados `success` / `error` y opciones (`silentMutationErrors`) que se reemplazan por toasts (§6).

## Criterios de aceptación

- [ ] `useEntityCrud`: toast de éxito al crear, editar, eliminar y reactivar; toast de error si falla. Sin `success` / `silentMutationErrors`.
- [ ] `useEntityList` devuelve `{ list, error }` y avisa con un toast de error.
- [ ] Ningún `console.error` sin un aviso al usuario.
- [ ] Tests de `useEntityCrud` (alta OK / error) con funciones falsas.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/hooks/useEntityCrud.js`
- `frontend/src/hooks/useEntityList.js`
- `frontend/src/hooks/useAsyncData.js`
- `frontend/src/hooks/usePurchaseList.js`

## Reglas

- [[catedra-frontend]] §6
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[BAS-02]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
