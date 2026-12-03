---
tipo: epica
id: FND
descripcion: "Fundaciones"
actualizado: 2026-11-30
---

# FND — Fundaciones

Monorepo, vault, contexto para la IA, CI y cierre de los repos viejos. Bloquea al resto.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[FND-01]] | Monorepo con el historial de los tres proyectos |
| [[FND-02]] | Cargar brain/ (vault de Obsidian) |
| [[FND-03]] | AGENTS.md, CLAUDE.md y skills alineadas con la cátedra |
| [[FND-04]] | CI con GitHub Actions |
| [[FND-05]] | Cerrar los repos viejos e invitar a Juan |
| [[FND-06]] | Validar el vault con un agente sin contexto |
| [[FND-07]] | Guía de revisión paso a paso en cada PR |
| [[FND-08]] | Revisión liviana: lo mecánico lo verifican quien abre el PR y el CI |
| [[FND-09]] | Actualizar las acciones del CI a Node 24 |
| [[FND-10]] | Contexto de sesión garantizado: hook SessionStart y skill /tarea |
| [[FND-11]] | Registrar las respuestas a las preguntas abiertas del 2026-12-01 |
| [[FND-12]] | Las sesiones arrancan desde dev y el hook avisa si la rama está atrasada |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "FND"
SORT orden ASC
```
