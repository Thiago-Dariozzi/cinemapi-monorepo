---
tipo: arquitectura
descripcion: Cómo funciona brain/ (vault de Obsidian), cómo lo carga la IA y cómo se mantiene vivo.
actualizado: 2026-12-01
---

# Segundo cerebro

El modelo es el de VeladaPass (ver `_fuentes/veladapass-como-se-da-contexto.md`), adaptado a CinemAPI ([[0002-brain-como-fuente-de-verdad]]).

## Cadena de carga

```
Claude Code carga solo:   CLAUDE.md (@AGENTS.md) ──► AGENTS.md
Hook SessionStart:        orden de lectura y prioridad (README) + decisiones + preguntas abiertas + tareas activas (< 9.000 caracteres)
Skill /tarea <ID>:        visión + glosario + cómo trabajar + tarea + dependencias + lo que cita (05-catedra, ADR) + arquitectura según sus archivos
backend/CLAUDE.md, frontend/CLAUDE.md, mobile/AGENTS.md ──► apuntan a AGENTS.md y a su nota de arquitectura
```

Las dos primeras líneas entran solas en cada sesión; la tercera, al tomar una tarea. Así el contexto no depende de que el agente siga los links ([[0024-contexto-de-sesion-con-hook-y-skill-tarea]]).

No hay instrucciones duplicadas: los `CLAUDE.md` de cada carpeta solo dicen qué leer y cuál es su Definition of Done.

## Convenciones de notas

- Nombres en kebab-case sin tildes; el título legible va en el H1.
- Una nota por tema, enlazada con `[[wikilinks]]`. Los nombres de nota son únicos en todo el vault.
- Frontmatter con `tipo`, `descripcion` y `actualizado` (AAAA-MM-DD). Las tareas suman `estado`.
- Lo no definido se escribe `[A DEFINIR]` y se lista en [[preguntas-abiertas]].
- Obsidian crea las notas nuevas en `00-inbox/` y toma las plantillas de `_plantillas/`.

| Tipo | Frontmatter | Cuerpo |
|---|---|---|
| ADR | `tipo: adr`, `id`, `estado` (propuesta / aceptada / reemplazada), `area`, `fecha`, `reemplaza`, `reemplazada_por`, `actualizado` | Contexto, Decisión, Alternativas descartadas, Consecuencias |
| Tarea | `id`, `titulo`, `epica`, `tipo`, `estado`, `depende_de`, `orden`, `archivos`, `actualizado` | Descripción, Criterios de aceptación, Archivos, Reglas, Depende de, Notas |
| Sesión | `tipo: sesion`, `actualizado` | Qué se hizo, Decisiones, Notas afectadas, Pendientes |

## Cómo se mantiene vivo

- Cada tarea se cierra actualizando el vault **en el mismo PR** que el código: su estado, los ADR nuevos y las notas que cambiaron.
- `_fuentes/` es solo lectura: si contradice una nota, vale la nota.
- Criterio de validación ([[FND-06]]): un agente sin historial, leyendo solo `AGENTS.md` y el vault (sin `_fuentes/`), tiene que responder bien preguntas como "¿hasta cuándo puede cancelar un cliente?" o "¿dónde va un fetch en el front?", citando la nota o el ADR.

## Plugins de Obsidian (opcionales)

- **Dataview**: muestra las tablas de progreso del [[backlog]] y de cada épica. Sin el plugin, esas tablas se ven como bloques de código.
- **Templates** (viene con Obsidian): usa `_plantillas/`.
