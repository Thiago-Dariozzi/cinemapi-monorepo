---
id: FND-09
titulo: "Actualizar las acciones del CI a Node 24"
epica: FND
tipo: chore
estado: en revision
depende_de: [FND-04]
orden: 45
archivos: [".github/workflows/frontend.yml", ".github/workflows/backend.yml"]
actualizado: 2026-11-30
---

# FND-09 — Actualizar las acciones del CI a Node 24

Épica: [[FND]]

## Descripción

Las corridas del CI de [[FND-04]] terminan en verde pero con un aviso: "Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24". Lo dan `actions/checkout@v4` y `actions/setup-node@v4` en `frontend.yml`, y `actions/checkout@v4` y `actions/setup-dotnet@v4` en `backend.yml`. Hoy GitHub las fuerza a correr con Node 24, pero cuando saque Node 20 de los runners pueden dejar de andar. Se suben a la versión mayor que ya corre en Node 24.

## Criterios de aceptación

- [x] `actions/checkout`, `actions/setup-node` y `actions/setup-dotnet` en `@v5` en los dos workflows.
- [x] Las corridas de Frontend y Backend del PR terminan en verde y **sin** el aviso de Node.js 20 en las anotaciones.
- [x] El resto de los workflows no cambia (disparadores, `paths`, Node 22 para el front, .NET 10 y LocalDB para el back).

## Archivos

- `.github/workflows/frontend.yml`
- `.github/workflows/backend.yml`

## Reglas

- [[0004-ramas-main-y-dev]]

## Depende de

- [[FND-04]]

## Cómo revisar

**Ya verificado**

- CI del PR #7 en verde: **Frontend** (lint, build y 29 tests) y **Backend** (build, 352/352 tests con integración en LocalDB, y format).
- Las dos corridas terminaron **sin anotaciones**. Antes del cambio, las de `dev` tenían el aviso "Node.js 20 is deprecated" en las dos.
- **No verificado:** el anuncio de GitHub sobre Node 20, porque la red de la sesión no llega a `github.blog`. Lo cubre el CI: `@v5` existe y no dispara el aviso.

**Revisión rápida**

No hace falta levantar nada.

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Checks del PR | Mirar "Frontend" y "Backend" | Los dos con ✓ verde |
| 2 | *Actions* → corrida "Backend" de este PR → *Summary* | Mirar "Annotations" | No aparece el aviso "Node.js 20 is deprecated" |

Mirar en el código:

- `.github/workflows/frontend.yml` y `.github/workflows/backend.yml`: solo cambian los `@v4` por `@v5`.

## Notas

- La `node-version: 22` del front es la versión con la que se corre `npm`; no tiene que ver con el aviso, que habla del Node interno de cada acción.
- No se pudo leer el anuncio de GitHub (`github.blog`) desde la sesión en la nube: la red no lo permite. Que `@v5` exista y corra en Node 24 se verifica con las anotaciones del CI del PR.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/7
