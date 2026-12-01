---
id: FND-10
titulo: "Contexto de sesión garantizado: hook SessionStart y skill /tarea"
epica: FND
tipo: chore
estado: en revision
depende_de: [FND-03]
orden: 46
archivos: [".claude/hooks/session-start.mjs", ".claude/settings.json", ".claude/skills/tarea/SKILL.md", ".claude/skills/tarea/contexto.mjs", ".github/pull_request_template.md", "brain/como-revisar.md", "brain/como-trabajar.md", "AGENTS.md"]
actualizado: 2026-12-01
---

# FND-10 — Contexto de sesión garantizado: hook SessionStart y skill /tarea

Épica: [[FND]]

## Descripción

Hoy lo único que Claude Code carga solo al arrancar es `CLAUDE.md` → `AGENTS.md`. El resto del contexto (el orden de lectura de `brain/README.md`, las decisiones, las preguntas abiertas, la nota de la tarea y lo que cita) depende de que el agente siga la instrucción de leerlo, y eso no está garantizado: en la sesión del 2026-11-30 no se leyeron completos [[vision-y-alcance]], [[glosario]] ni [[preguntas-abiertas]]. Se agrega un hook `SessionStart` que mete ese contexto en cada sesión, una skill `/tarea <ID>` que carga la tarea con todo lo que cita, y una sección "Notas leídas" en el PR para que quien revisa vea qué se leyó.

## Criterios de aceptación

- [x] Hook `SessionStart` en `.claude/hooks/session-start.mjs` (Node, para que corra igual en Windows, macOS y Linux), registrado en `.claude/settings.json`. Carga el orden de lectura y la prioridad de `brain/README.md`, la lista de decisiones, [[preguntas-abiertas]] y las tareas activas, en menos de 9.000 caracteres para que Claude Code lo meta entero en el contexto.
- [x] El hook nunca frena la sesión: si falta un archivo o algo falla, avisa y sale con código 0.
- [x] Skill `/tarea <ID>` en `.claude/skills/tarea/`: escribe en un archivo la nota completa, [[vision-y-alcance]], [[glosario]], [[como-trabajar]] y los `[[links]]` de la nota (reglas, ADR, arquitectura); verifica `depende_de` y termina listando las notas leídas.
- [x] Sección "Notas leídas" en `.github/pull_request_template.md` y en [[como-revisar]].
- [x] ADR nuevo y [[indice-decisiones]] actualizado; `AGENTS.md` menciona el hook y `/tarea`.

## Archivos

- `.claude/hooks/session-start.mjs`
- `.claude/settings.json`
- `.claude/skills/tarea/SKILL.md` y `.claude/skills/tarea/contexto.mjs`
- `brain/como-trabajar.md`, `brain/04-arquitectura/segundo-cerebro.md`, `brain/_plantillas/tarea.md` y la sección "Cómo revisar" de las tareas pendientes
- `brain/03-decisiones/0024-contexto-de-sesion-con-hook-y-skill-tarea.md` e [[indice-decisiones]]
- `.github/pull_request_template.md`
- `brain/como-revisar.md`
- `AGENTS.md`

## Reglas

- [[0002-brain-como-fuente-de-verdad]]
- [[0023-revision-liviana-con-verificacion-automatica]]

## Depende de

- [[FND-03]]

## Cómo revisar

**Notas leídas**

- `brain/README.md`, [[como-trabajar]], [[como-revisar]], [[indice-decisiones]], [[segundo-cerebro]], [[0002-brain-como-fuente-de-verdad]], [[0023-revision-liviana-con-verificacion-automatica]], `brain/_plantillas/adr.md` y `brain/_plantillas/tarea.md`.

**Ya verificado**

- `session-start.mjs`: corre y sale con código 0; imprime 5.861 caracteres (orden de lectura, prioridad, 24 decisiones, preguntas abiertas y tareas activas). Sin `CLAUDE_PROJECT_DIR` encuentra el repo igual; con una ruta que no existe avisa y no frena.
- **Hallazgo:** la primera versión imprimía 21 KB. Al reanudarse esta sesión sobre la rama, el hook corrió de verdad y Claude Code metió solo una vista previa de 2 KB (el resto quedó en un archivo). Por eso se achicó la salida y lo largo pasó a `/tarea`.
- `contexto.mjs`: probado con GEN-03, AUT-01, BCK-01, MOB-01 y FND-10. Por la terminal imprime menos de 1 KB; el archivo de GEN-03 tiene 11 notas (unos 51.000 caracteres, 822 líneas). Con GEN-03 marca **ATENCIÓN** porque GEN-01 todavía no está `hecha` en `dev`. Con un ID inválido explica el uso y sale con código 1.
- Claude Code reconoció la skill `tarea` en la misma sesión en que se creó.
- **No verificado:** una sesión nueva con la versión corta del hook (la larga sí se vio correr al reanudar esta sesión).

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Una sesión nueva de Claude Code en el repo, en esta rama | Preguntar "¿qué dice la pregunta P-01 y qué tarea frena?" sin pedirle que lea nada | Responde con P-01 y AUT-05 sin abrir archivos (si Claude Code pide confiar en los hooks del proyecto, aceptar) |
| 2 | La misma sesión | Escribir `/tarea GEN-03` | Avisa si GEN-01 no está `hecha`, muestra "Notas leídas" y lee el archivo de contexto entero |
| 3 | Este PR | Mirar la sección "Notas leídas" | Está, y la plantilla de PR la pide |

Mirar en el código:

- `.claude/hooks/session-start.mjs`: qué secciones imprime, `MAX_CHARS` y que siempre salga con código 0.
- `.claude/skills/tarea/contexto.mjs`: cómo arma la lista de notas (links de la tarea + `BY_AREA`).

## Notas

- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/10
