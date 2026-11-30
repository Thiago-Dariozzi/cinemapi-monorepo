---
id: FND-04
titulo: "CI con GitHub Actions"
epica: FND
tipo: chore
estado: en revision
depende_de: [FND-03]
orden: 4
archivos: [".github/workflows/frontend.yml", ".github/workflows/backend.yml"]
actualizado: 2026-11-30
---

# FND-04 — CI con GitHub Actions

Épica: [[FND]]

## Descripción

Correr la DoD automáticamente en cada PR a `dev` y a `main` ([[0004-ramas-main-y-dev]]).

## Criterios de aceptación

- [x] Front (`frontend.yml`, ubuntu, Node 22): `npm ci`, `npm run lint`, `npm run build` y `npm run test`.
- [x] Back (`backend.yml`, windows-latest, .NET 10): restore, build, **todos** los tests (unitarios, integración con LocalDB y API) y `dotnet format --verify-no-changes`. Resuelve P-04: el runner trae el runtime de LocalDB y el workflow crea y arranca la instancia `MSSQLLocalDB`.
- [x] Solo se corre la parte del monorepo que cambió: filtro de `paths` sobre el PR completo (`pull_request` a `dev` / `main`) y en los push a `dev` / `main`. También se puede lanzar a mano (`workflow_dispatch`).

## Archivos

- `.github/workflows/frontend.yml`
- `.github/workflows/backend.yml`

## Reglas

- [[0004-ramas-main-y-dev]]

## Depende de

- [[FND-03]]

## Cómo revisar

**Ya verificado:**

- Corrida de prueba en la rama (2026-11-30): **Frontend ✓** en unos 40 s (lint, build y 29 tests) y **Backend ✓** en unos 3 min (build, 352/352 tests con 24 de integración contra LocalDB, y format).
- No se pudo verificar desde acá: que GitHub muestre los checks en el PR con los disparadores `pull_request`. Se ve al abrir este PR.

**Revisión rápida** (no hace falta levantar nada):

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | El PR, abajo de todo (sección de checks) | Mirar | Aparecen "Frontend / lint, build y tests" y "Backend / build, tests y format", primero en amarillo y después con ✓ verde |
| 2 | Pestaña *Actions* del repo | Abrir la corrida "Backend" → "Tests" | Al final dice `Passed: 352` |

**Mirar en el código:**

- `.github/workflows/backend.yml`: el paso "Iniciar SQL Server LocalDB" y `runs-on: windows-latest`.
- `.github/workflows/frontend.yml`: los `paths`, para que solo corra si cambió `frontend/`.

## Notas

- Minutos de Actions: el repo privado usa el cupo gratis de la cuenta. Windows cuenta doble, así que una corrida del back gasta unos 6 minutos. Por eso los `paths`: un PR que solo toca `brain/` no corre nada.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/5
