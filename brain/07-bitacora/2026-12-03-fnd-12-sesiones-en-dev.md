---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — Las sesiones se pasan a dev y primer release a main

## Qué se hizo

- Se mergearon [[FIN-02]] (PR #15) y [[FND-12]] (PR #16). Las dos notas pasan a hecha, y [[FIN-01]] había pasado en el PR de FIN-02.
- Thiago abrió una sesión nueva de Claude Code. La sesión clonó `main` (la rama por defecto, atrasada desde FND-03), leyó ese vault y rehízo BAS-01, que ya estaba hecha. [[FND-12]] suma el paso 0 del arranque en `AGENTS.md` (pasarse a `dev`) y el aviso del hook `SessionStart`.
- Primer `release:` de `dev` a `main` (PR #1 a #16), para que `main` tenga el paso 0 y el hook. DoD sobre `dev` antes de abrirlo: front con lint, build y 66 tests; back con build, format y 188 tests unitarios. El CI repite todo en el PR.

## Decisiones

- `main` sigue siendo la rama por defecto, como en VeladaPass. En su lugar, cada sesión se pasa a `dev` ([[como-trabajar]]).

## Notas afectadas

- [[FIN-02]], [[FND-12]], [[como-trabajar]], `AGENTS.md`.

## Pendientes

- Thiago tiene que borrar la rama `claude/intelligent-galileo-2k545s`: desde la sesión en la nube no se puede.
- Siguiente: [[FIN-03]].
