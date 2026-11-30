---
id: FND-04
titulo: "CI con GitHub Actions"
epica: FND
tipo: chore
estado: pendiente
depende_de: [FND-03]
orden: 4
archivos: [".github/workflows/ci.yml"]
actualizado: 2026-11-30
---

# FND-04 — CI con GitHub Actions

Épica: [[FND]]

## Descripción

Correr la DoD automáticamente en cada PR a `dev` y a `main` ([[0004-ramas-main-y-dev]]).

## Criterios de aceptación

- [ ] Front: `npm ci`, `npm run lint`, `npm run build` y `npm run test` (ubuntu).
- [ ] Back: `dotnet build` y los tests unitarios. Los de integración, según P-04 de [[preguntas-abiertas]].
- [ ] Solo se corre la parte del monorepo que cambió (filtro de paths).

## Archivos

- `.github/workflows/ci.yml`

## Reglas

- [[0004-ramas-main-y-dev]]

## Depende de

- [[FND-03]]

## Cómo revisar

(Se completa al abrir el PR: "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada en parte por P-04 (LocalDB solo en Windows).
- PR:
