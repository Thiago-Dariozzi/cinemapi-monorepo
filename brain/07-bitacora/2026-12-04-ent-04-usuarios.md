---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — ENT-04: Usuarios según la cátedra

## Qué se hizo

- [[ENT-04]]: Clientes y Administradores pasan de `components/Users/` a `components/catalog/` con el patrón de [[ENT-01]] (`userDashboard`, `userContainer`, `userCard`, `newUser`, `userSearch`, `userFields.js`).
- `UserSearch` pasa a un `Form` de react-bootstrap; el estado del usuario va en un `Badge` y las confirmaciones de baja y reactivación nombran al usuario.
- Se borran de `index.css` las clases que quedaron sin uso (`.entity-card*`, `.status-pill*`, `.search-bar*`).
- 6 tests nuevos (175 en total). Probado con Playwright contra la API como Admin (clientes) y SuperAdmin (administradores).

## Decisiones

- Ninguna nueva. Usuarios queda en `catalog/`, el área de las entidades del staff ([[frontend]]), y se sumó al "Patrón de un ABM" la excepción de los dados de baja y el buscador.

## Notas afectadas

- [[ENT-04]], [[ENT-03]] (hecha), [[frontend]], [[testing-frontend]], [[pantallas-por-rol]], [[REV-09]], [[FIN]]; `frontend/README.md`.

## Pendientes

- Sigue [[ENT-05]].
- En la base local quedó un cliente de prueba dado de baja ("Prueba ENT04 80111 editado", `ent04.80111@playwright.test`): los usuarios no tienen baja física.
