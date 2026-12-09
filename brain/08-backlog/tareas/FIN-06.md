---
id: FIN-06
titulo: "release: entrega final (dev → main) y verificación del deploy"
epica: FIN
tipo: chore
estado: hecha
depende_de: [FIN-02, FIN-03, FIN-04]
orden: 68
archivos: [".github/workflows/", "README.md"]
actualizado: 2026-12-09
---

# FIN-06 — release: entrega final (dev → main) y verificación del deploy

Épica: [[FIN]]

## Descripción

Cerrar la entrega: pasar `dev` a `main` con un PR `release: entrega final` ([[0004-ramas-main-y-dev]]) y verificar que la web (cliente y servidor) y el mobile funcionan publicados.

## Criterios de aceptación

- [x] CI en verde: back (build, tests y format) y front (lint, build y tests) sobre `dev` en el PR de la release.
- [x] PR `release: entrega final` a `main` (#66, mergeado el 2026-12-09), anotado en la bitácora [[2026-12-09-expo-go-y-release-final]].
- [x] Front y back publicados en Azure desde `main` ([[BCK-13]], [[CIE-05]]); URLs en el `README.md`. Publicados el 2026-12-05 con los releases #58 y #60, y de nuevo el 2026-12-09 con la release final #66: **Deploy backend** (migraciones, publicación y health check) y **Deploy frontend** en verde.
- [x] App mobile probada en Expo Go contra la API publicada: Thiago, 2026-12-09, en su iPhone ([[MOB-03]]).

## Archivos

- `.github/workflows/`
- `README.md`

## Reglas

- [[0004-ramas-main-y-dev]]
- [[0028-deploy-en-azure]]

## Depende de

- [[FIN-02]]
- [[FIN-03]]
- [[FIN-04]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/FIN-06.md`
- `brain/04-arquitectura/deploy.md`
- `brain/03-decisiones/0004-ramas-main-y-dev.md`, `brain/03-decisiones/0028-deploy-en-azure.md`

### Ya verificado

- El PR de la release (#66) tuvo el CI del back y del front en verde y se mezcló sin conflictos.
- Después del merge, en *Actions*:
  - **Deploy backend**: los jobs "build y publish" y "migraciones y deploy" en verde, incluido el health check;
  - **Deploy frontend**: el job "build y deploy" en verde.
- La app móvil la probó Thiago en Expo Go contra la API publicada.
- **No verificado desde la sesión:** la web publicada (el proxy bloquea las URLs de Azure). Lo prueba Thiago con la revisión rápida.

### Revisión rápida

**Para probar** (en la web publicada, como SuperAdmin, en Películas):

1. Al abrir el formulario de alta no aparece el aviso rojo de campos faltantes.
2. Una función para hoy dentro de 1 hora se crea (`TZ` funciona); una a una hora que ya pasó da "no puede empezar en el pasado".

**Para mirar:**

- *Actions* → las corridas de **Deploy backend** y **Deploy frontend** del 2026-12-09.

## Notas

- PR de la release: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/66
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/67
