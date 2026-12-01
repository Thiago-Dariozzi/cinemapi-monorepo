---
id: FND-05
titulo: "Cerrar los repos viejos e invitar a Juan"
epica: FND
tipo: chore
estado: pendiente
depende_de: [FND-03]
orden: 5
archivos: []
actualizado: 2026-12-01
---

# FND-05 — Cerrar los repos viejos e invitar a Juan

Épica: [[FND]]

## Descripción

Después de la exposición de Juan: traer al monorepo lo que haya cambiado en `CinemAPI` / `CinemAPIFront`, archivar esos repos (sin borrarlos), con un README que apunte al monorepo, e invitar a Juan como colaborador.

## Criterios de aceptación

- [ ] Los commits nuevos de los repos viejos están en el monorepo (filter-repo + merge, o cherry-pick a la carpeta correspondiente).
- [ ] `CinemAPI` y `CinemAPIFront` archivados, con un aviso en el README.
- [ ] Juan invitado al monorepo y con el vault leído.

## Archivos

- (sin archivos de código)

## Reglas

- [[0001-monorepo-backend-frontend-mobile]]

## Depende de

- [[FND-03]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada hasta después de la exposición de Juan (P-09).
- La exposición de Juan es el 2026-12-01 a las 20 h (P-09): la tarea se toma después.
- PR:
