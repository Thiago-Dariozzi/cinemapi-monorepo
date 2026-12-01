---
tipo: adr
id: "0024"
estado: aceptada
area: proceso
fecha: 2026-12-01
reemplaza:
reemplazada_por:
actualizado: 2026-12-01
---

# ADR-0024 — Contexto de sesión garantizado: hook SessionStart y skill /tarea

## Contexto

Claude Code carga solo `CLAUDE.md` (y con él `AGENTS.md`) al arrancar una sesión. El resto del contexto (el orden de lectura de [[README]], las decisiones, las preguntas abiertas, la nota de la tarea y lo que cita) dependía de que el agente siguiera la instrucción de leerlo. En la sesión del 2026-11-30 no se leyeron completos [[vision-y-alcance]], [[glosario]] ni [[preguntas-abiertas]], aunque [[0002-brain-como-fuente-de-verdad]] los pone primero. Quien revisa un PR tampoco tenía forma de ver qué se había leído.

## Decisión

- Un hook `SessionStart` (`.claude/hooks/session-start.mjs`, registrado en `.claude/settings.json`) imprime al arrancar cada sesión (y al retomarla o compactarla) el contenido de [[README]], [[vision-y-alcance]], [[glosario]], [[indice-decisiones]], [[preguntas-abiertas]] y [[como-trabajar]], más las tareas en curso, en revisión o bloqueadas. Lo impreso entra solo en el contexto. Está escrito en Node para que corra igual en Windows, macOS y Linux, y nunca frena la sesión: si algo falla, avisa y sale con código 0.
- Una skill `/tarea <ID>` (`.claude/skills/tarea/`) corre `contexto.mjs`, que imprime la nota de la tarea, el estado de sus dependencias, cada nota de `brain/` que enlaza y las notas de arquitectura y cátedra según los archivos que toca. Termina con la lista "Notas leídas".
- El PR suma la sección "Notas leídas" (plantilla, [[como-revisar]], [[como-trabajar]] y plantilla de tarea).

## Alternativas descartadas

- Copiar las notas dentro de `AGENTS.md`: duplicaría la fuente de verdad y se desactualizaría.
- Cargar todo `brain/` en cada sesión: son unos 220 KB sin `_fuentes/`, ocupa contexto que hace falta para el código y la mayoría no aplica a la tarea.
- Dejarlo solo como instrucción en `AGENTS.md`: es lo que había y no alcanzó.

## Consecuencias

- Cada sesión arranca con unos 20 KB del vault ya cargados. Si se agrega una nota que todos tienen que leer siempre, se suma a la lista `NOTES` del hook.
- Las tareas citan sus reglas con `[[links]]` en la nota: lo que no está enlazado, `/tarea` no lo carga.
- Tarea [[FND-10]].
