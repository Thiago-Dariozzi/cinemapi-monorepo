---
id: FND-01
titulo: "Monorepo con el historial de los tres proyectos"
epica: FND
tipo: chore
estado: hecha
depende_de: []
orden: 1
archivos: ["backend/", "frontend/", "mobile/", ".gitignore", ".editorconfig", ".claude/"]
actualizado: 2026-11-30
---

# FND-01 — Monorepo con el historial de los tres proyectos

Épica: [[FND]]

## Descripción

Unir `CinemAPI`, `CinemAPIFront` y `CinemapiPhone` en un monorepo conservando el historial de `main` de cada uno ([[0001-monorepo-backend-frontend-mobile]]).

## Criterios de aceptación

- [x] `backend/`, `frontend/` y `mobile/` con su historial (`git filter-repo`): 63 + 64 commits.
- [x] `.gitignore` y `.editorconfig` en la raíz; `.claude/` unificado en la raíz.
- [x] `frontend/eslint.config.js` y el hook de formato ya no mencionan `CinemapiPhone`.
- [x] `frontend/`: lint, build y 27 tests en verde desde la nueva ubicación.
- [x] `backend/`: `dotnet build` y `dotnet test` desde la nueva ubicación. Lo verificó el CI de [[FND-04]] el 2026-11-30: build OK y 352/352 tests, con integración en LocalDB.

## Archivos

- `backend/`
- `frontend/`
- `mobile/`
- `.gitignore`
- `.editorconfig`
- `.claude/`

## Reglas

- [[0001-monorepo-backend-frontend-mobile]]

## Depende de

- (nada)

## Notas

- Se armó el 2026-11-30. Las ramas `claude/beautiful-cray-4d4b9b` y `revert-1-juan-feature` del front no se migraron (no estaban en `main`). El último punto queda para quien tenga .NET 10 instalado.
- PR:
