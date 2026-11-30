---
id: FND-08
titulo: "Revisión liviana: lo mecánico lo verifican quien abre el PR y el CI"
epica: FND
tipo: docs
estado: en revision
depende_de: [FND-07]
orden: 44
archivos: [".github/pull_request_template.md", "brain/como-revisar.md", "brain/como-trabajar.md", "AGENTS.md", ".claude/agents/", ".claude/skills/"]
actualizado: 2026-11-30
---

# FND-08 — Revisión liviana: lo mecánico lo verifican quien abre el PR y el CI

Épica: [[FND]]

## Descripción

Pedido de Thiago (2026-11-30): la guía de FND-07 lo obligaba a bajar la rama, correr todos los comandos y seguir una tabla larga. En VeladaPass, quien revisa solo chequea que funcione y mira un poco el código. Se pasa a [[0023-revision-liviana-con-verificacion-automatica]], que reemplaza a la 0022.

## Criterios de aceptación

- [x] Plantilla de PR con "Ya verificado" (incluye lo que no se pudo verificar) y "Revisión rápida" (1 a 4 pasos y 1 a 3 archivos).
- [x] [[como-revisar]] reescrita como revisión rápida de unos 5 minutos.
- [x] ADR-0023; ADR-0022 marcado como reemplazado; [[indice-decisiones]] actualizado.
- [x] `AGENTS.md`, [[como-trabajar]], los revisores, las skills, la plantilla de tarea y las tareas pendientes, actualizados.

## Archivos

- `.github/pull_request_template.md`, `brain/como-revisar.md`, `brain/como-trabajar.md`, `AGENTS.md`
- `brain/03-decisiones/0022-...`, `0023-...`, `indice-decisiones.md`
- `.claude/agents/revisor-frontend.md`, `revisor-backend.md`, `.claude/skills/react-catedra/`, `nueva-pantalla-crud/`
- `brain/_plantillas/tarea.md`, `brain/08-backlog/tareas/*.md`

## Reglas

- [[0023-revision-liviana-con-verificacion-automatica]]

## Depende de

- [[FND-07]]

## Cómo revisar

**Ya verificado:** solo cambia documentación y configuración de la IA. No hay código. No hay `[[links]]` rotos en el vault y no queda ninguna referencia vieja a "Cómo revisar (paso a paso)".

**Revisión rápida** (no hace falta levantar nada):

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | *Files changed* → `.github/pull_request_template.md` | Leerla | Dos secciones cortas: "Ya verificado" y "Revisión rápida" |
| 2 | *Files changed* → `brain/como-revisar.md` | Leer "Revisión rápida" | 6 pasos, unos 5 minutos, sin correr lint, build ni tests |

**Mirar en el código:**

- `AGENTS.md`, regla 13: dice quién verifica qué.

## Notas

- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/4
