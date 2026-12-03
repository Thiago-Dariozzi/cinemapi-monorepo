---
id: REV-12
titulo: "Revisar archivo por archivo: configuración y documentación del repo"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 80
archivos: [".github", ".claude", "AGENTS.md", "CLAUDE.md", "README.md", "backend/README.md", "frontend/README.md"]
actualizado: 2026-12-02
---

# REV-12 — Revisar archivo por archivo: configuración y documentación del repo

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `.github, .claude, AGENTS.md, CLAUDE.md, README.md, backend/README.md, frontend/README.md` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
- **Código de más:** estado de React que nadie actualiza, validaciones que ya hace el framework o el back, manejadores propios de algo que ya viene (errores, 404), abstracciones con un solo uso, código muerto.
- **Errores:** casos borde, `null`, async sin `await`, errores tragados (`console.error` sin aviso al usuario), fechas y zonas horarias.
- **Malas prácticas de la cátedra:** [[catedra-frontend]] §13 y [[catedra-backend]] §14 (qué evitar).
- **Estilo:** nombres, comentarios ([[0026-back-comentarios-puntuales-en-ingles]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]), duplicación.
- **Tests:** que el comportamiento del archivo esté cubierto.

## Criterios de aceptación

- [ ] Cada archivo de la lista revisado y tildado.
- [ ] Hallazgos corregidos o anotados como tareas `fix`.
- [ ] DoD de la carpeta en verde.

### Archivos a revisar

- [ ] `.claude/agents/revisor-backend.md`
- [ ] `.claude/agents/revisor-frontend.md`
- [ ] `.claude/hooks/format.mjs`
- [ ] `.claude/hooks/session-start.mjs`
- [ ] `.claude/settings.json`
- [ ] `.claude/skills/auditar-backend/SKILL.md`
- [ ] `.claude/skills/auditar-frontend/SKILL.md`
- [ ] `.claude/skills/clean-architecture/SKILL.md`
- [ ] `.claude/skills/dotnet-csharp/SKILL.md`
- [ ] `.claude/skills/efcore-data/SKILL.md`
- [ ] `.claude/skills/nueva-entidad/SKILL.md`
- [ ] `.claude/skills/nueva-pantalla-crud/SKILL.md`
- [ ] `.claude/skills/react-catedra/SKILL.md`
- [ ] `.claude/skills/tarea/SKILL.md`
- [ ] `.claude/skills/tarea/contexto.mjs`
- [ ] `.claude/skills/testing-dotnet/SKILL.md`
- [ ] `.claude/skills/testing-react/SKILL.md`
- [ ] `.github/pull_request_template.md`
- [ ] `.github/workflows/backend.yml`
- [ ] `.github/workflows/frontend.yml`
- [ ] `AGENTS.md`
- [ ] `CLAUDE.md`
- [ ] `README.md`
- [ ] `backend/README.md`
- [ ] `frontend/README.md`

## Archivos

- `.github`
- `.claude`
- `AGENTS.md`
- `CLAUDE.md`
- `README.md`
- `backend/README.md`
- `frontend/README.md`

## Reglas

- [[catedra-frontend]]
- [[catedra-backend]]
- [[react-oficial]]
- [[dotnet-oficial]]

## Depende de

- [[FIN-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La lista se generó el 2026-12-02 con `git ls-files`. Antes de empezar, regenerarla: la épica [[FIN]] cambia archivos.
- Bloqueada hasta cerrar la entrega final ([[FIN-06]]).
- PR:
