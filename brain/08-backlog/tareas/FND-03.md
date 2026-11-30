---
id: FND-03
titulo: "AGENTS.md, CLAUDE.md y skills alineadas con la cátedra"
epica: FND
tipo: docs
estado: hecha
depende_de: [FND-02]
orden: 3
archivos: ["AGENTS.md", "CLAUDE.md", "README.md", "backend/CLAUDE.md", "frontend/CLAUDE.md", "mobile/AGENTS.md", ".claude/skills/", ".claude/agents/"]
actualizado: 2026-11-30
---

# FND-03 — AGENTS.md, CLAUDE.md y skills alineadas con la cátedra

Épica: [[FND]]

## Descripción

Que toda herramienta entre por `AGENTS.md`, y que las skills y los agentes no contradigan a la cátedra ni a los ADR.

## Criterios de aceptación

- [x] `CLAUDE.md` = `@AGENTS.md`; `AGENTS.md` con el arranque, las reglas y el mapa.
- [x] Los `CLAUDE.md` / `AGENTS.md` de las subcarpetas apuntan al vault.
- [x] La skill `react-cineapi` se reemplaza por `react-catedra`; las demás skills y los revisores apuntan a `brain/`.

## Archivos

- `AGENTS.md`
- `CLAUDE.md`
- `README.md`
- `backend/CLAUDE.md`
- `frontend/CLAUDE.md`
- `mobile/AGENTS.md`
- `.claude/skills/`
- `.claude/agents/`

## Reglas

- [[0002-brain-como-fuente-de-verdad]]
- [[0013-la-catedra-gana-sobre-decisiones-previas]]

## Depende de

- [[FND-02]]

## Notas

- PR:
