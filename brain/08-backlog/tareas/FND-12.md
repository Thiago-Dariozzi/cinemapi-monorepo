---
id: FND-12
titulo: "Las sesiones se pasan a dev y el hook avisa si la rama está atrasada"
epica: FND
tipo: chore
estado: hecha
depende_de: [FND-10]
orden: 81
archivos: [".claude/hooks/session-start.mjs", "AGENTS.md", "brain/como-trabajar.md"]
actualizado: 2026-12-03
---

# FND-12 — Las sesiones se pasan a dev y el hook avisa si la rama está atrasada

Épica: [[FND]]

## Descripción

El 2026-12-03 Thiago abrió una sesión nueva de Claude Code en la nube y le recomendó BAS-01, que ya estaba hecha. La sesión clonó la rama por defecto del repo, `main`, que solo tiene FND-01 a FND-03: todavía no hubo un `release:` de `dev` a `main`. Leyó ese vault atrasado, rehízo BAS-01 desde `main` y la subió en una rama `claude/...` sin PR.

## Criterios de aceptación

- [x] La rama por defecto sigue siendo `main`, igual que en VeladaPass (pedido de Thiago del 2026-12-03). En su lugar, `AGENTS.md` suma un paso 0 al arranque: si la sesión no está en `dev` ni en una rama que salió de `dev`, lo primero es pasarse a `dev`.
- [x] Un `release:` de `dev` a `main` después de mergear esta tarea (abierto el 2026-12-03), para que `main` tenga el paso 0 y el hook. Sin eso, una sesión que clona `main` sigue leyendo el `AGENTS.md` viejo.
- [ ] La rama `claude/intelligent-galileo-2k545s`, con BAS-01 rehecha desde `main`, se borra sin mergear. Queda pendiente de Thiago: desde la sesión en la nube no se puede borrar.
- [x] El hook `SessionStart` avisa antes que nada si la sesión está en `main` o en una rama que no contiene `origin/dev`. Si `origin/dev` no está, intenta traerlo con un `git fetch`. Sin git o sin red no avisa ni frena la sesión.
- [x] [[como-trabajar]] explica por qué cada sesión se pasa a `dev`.

## Archivos

- `.claude/hooks/session-start.mjs`
- `AGENTS.md`
- `brain/como-trabajar.md`

## Reglas

- [[0004-ramas-main-y-dev]]
- [[0024-contexto-de-sesion-con-hook-y-skill-tarea]]

## Depende de

- [[FND-10]]

## Cómo revisar

**Notas leídas:** [[0004-ramas-main-y-dev]], [[0024-contexto-de-sesion-con-hook-y-skill-tarea]], [[como-trabajar]], [[FND]] y las del hook.

**Ya verificado**

- En una rama vieja (`fnd-10-contexto-de-sesion` con el hook nuevo copiado) el aviso sale primero. En la rama de esta tarea y en `dev` no sale. La salida queda en unos 8.000 caracteres, por debajo del límite de 9.000.
- **Limitación:** `main` no tiene el hook (llegó con FND-10, después del último merge a `main`) ni el paso 0. Hasta el próximo `release:`, una sesión que arranca en `main` no recibe ni el aviso ni la regla, salvo que se le pida pasarse a `dev`.

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Una sesión nueva, después del `release:` a `main` | Pedirle "¿con qué tarea seguimos?" | Antes de responder se pasa a `dev` y recomienda una tarea que de verdad está pendiente |

Mirar en el código: `branchWarning()` en `.claude/hooks/session-start.mjs`.

## Notas

- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/16
