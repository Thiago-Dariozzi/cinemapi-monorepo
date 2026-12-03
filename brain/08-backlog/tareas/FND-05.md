---
id: FND-05
titulo: "Cerrar los repos viejos e invitar a Juan"
epica: FND
tipo: chore
estado: bloqueada
depende_de: [FND-03]
orden: 5
archivos: []
actualizado: 2026-12-01
---

# FND-05 — Cerrar los repos viejos e invitar a Juan

Épica: [[FND]]

## Descripción

Decidido por Thiago (2026-12-02): desde ahora el único repo que vale es el monorepo y los repos viejos no se vuelven a usar ni se traen al monorepo. Juan prepara su recuperatorio (en unos 15 días) con su propio repo y su computadora. Después de eso: archivar `CinemAPI` y `CinemAPIFront` (sin borrarlos), con un README que apunte al monorepo, e invitar a Juan cuando vaya a trabajar en el monorepo.

## Criterios de aceptación

- [x] ~~Traer al monorepo los commits nuevos de los repos viejos~~: no se hace (decisión del 2026-12-02).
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
- Bloqueada hasta el recuperatorio de Juan (unos 15 días desde el 2026-12-01): hasta entonces usa los repos viejos.
- PR:
