---
tipo: epica
id: BCK
descripcion: "Backend vs cátedra"
actualizado: 2026-11-30
---

# BCK — Backend vs cátedra

Revisar el back contra los apuntes de la cátedra de backend, si existen.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[BCK-01]] | Auditar el back contra la cátedra de backend |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "BCK"
SORT orden ASC
```
