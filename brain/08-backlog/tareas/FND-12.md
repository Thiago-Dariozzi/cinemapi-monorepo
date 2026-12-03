---
id: FND-12
titulo: "Las sesiones arrancan desde dev y el hook avisa si la rama está atrasada"
epica: FND
tipo: chore
estado: en revision
depende_de: [FND-10]
orden: 81
archivos: [".claude/hooks/session-start.mjs", "brain/como-trabajar.md"]
actualizado: 2026-12-03
---

# FND-12 — Las sesiones arrancan desde dev y el hook avisa si la rama está atrasada

Épica: [[FND]]

## Descripción

El 2026-12-03 Thiago abrió una sesión nueva de Claude Code en la nube y le recomendó BAS-01, que ya estaba hecha. La sesión clonó la rama por defecto del repo, `main`, que solo tiene FND-01 a FND-03: todavía no hubo un `release:` de `dev` a `main`. Leyó ese vault atrasado, rehízo BAS-01 desde `main` y la subió en una rama `claude/...` sin PR.

## Criterios de aceptación

- [ ] La rama por defecto del repo en GitHub es `dev` (lo cambia Thiago en Settings → General → Default branch; desde la sesión en la nube no se puede).
- [ ] La rama `claude/intelligent-galileo-2k545s`, con BAS-01 rehecha desde `main`, se borra sin mergear (lo hace Thiago; desde la sesión no se puede).
- [x] El hook `SessionStart` avisa antes que nada si la sesión está en `main` o en una rama que no contiene `origin/dev`. Si `origin/dev` no está, intenta traerlo con un `git fetch`. Sin git o sin red no avisa ni frena la sesión.
- [x] [[como-trabajar]] dice que la rama por defecto es `dev` y por qué.

## Archivos

- `.claude/hooks/session-start.mjs`
- `brain/como-trabajar.md`

## Reglas

- [[0004-ramas-main-y-dev]]
- [[0024-contexto-de-sesion-con-hook-y-skill-tarea]]

## Depende de

- [[FND-10]]

## Cómo revisar

**Notas leídas:** [[0004-ramas-main-y-dev]], [[0024-contexto-de-sesion-con-hook-y-skill-tarea]], [[como-trabajar]], [[FND]] y las del hook.

**Ya verificado**

- En una rama vieja (`fnd-10-contexto-de-sesion` con el hook nuevo copiado) el aviso sale primero. En la rama de esta tarea y en `dev` no sale. La salida queda en unos 8.300 caracteres, por debajo del límite de 9.000.
- **Limitación:** `main` no tiene el hook (llegó con FND-10, después del último merge a `main`). Por eso el aviso no protege una sesión en `main` hasta el próximo `release:` ([[FIN-06]]). Lo que lo evita es que la rama por defecto sea `dev`.

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | GitHub, Settings → General | Default branch → `dev` | Una sesión nueva arranca en `dev` y no recomienda tareas hechas |
| 2 | Una sesión nueva en una rama vieja (por ejemplo `fnd-10-contexto-de-sesion`) | Abrirla después de mergear esta tarea | No se ve el aviso: esa rama todavía tiene el hook viejo. El aviso aparece en las ramas que salgan de `dev` desde ahora y queden atrasadas |

Mirar en el código: `branchWarning()` en `.claude/hooks/session-start.mjs`.

## Notas

- PR:
