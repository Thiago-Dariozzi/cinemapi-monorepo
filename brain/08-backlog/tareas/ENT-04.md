---
id: ENT-04
titulo: "Usuarios (clientes y administradores) según la cátedra"
epica: ENT
tipo: refactor
estado: pendiente
depende_de: [ENT-01]
orden: 26
archivos: ["frontend/src/components/Users/*"]
actualizado: 2026-12-03
---

# ENT-04 — Usuarios (clientes y administradores) según la cátedra

Épica: [[ENT]]

## Descripción

Igual que [[ENT-01]], para Usuarios. `UserSearch` pasa a `Form` de react-bootstrap.

## Criterios de aceptación

- [ ] Mismos criterios que ENT-01.
- [x] Baja y reactivación con `ConfirmModal` y toast. Ya cumplido (auditoría 2026-12-03): `EntityCard` confirma y `useEntityCrud` avisa "Usuario dado de baja" / "Usuario reactivado".
- [ ] La búsqueda sigue funcionando por nombre o email.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Users/*`

## Reglas

- [[ENT-01]]
- [[reglas-de-usuarios-y-roles]]

## Depende de

- [[ENT-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
