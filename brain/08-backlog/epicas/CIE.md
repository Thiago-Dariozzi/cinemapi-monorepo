---
tipo: epica
id: CIE
descripcion: "Cierre del front"
actualizado: 2026-11-30
---

# CIE — Cierre del front

Capa api, utils, CSS sobrante, README, tests y auditoría final contra la cátedra.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[CIE-01]] | Capa api: sin URL por defecto y mapeos revisados |
| [[CIE-02]] | utils y helpers revisados |
| [[CIE-03]] | index.css: borrar lo que ya no se usa |
| [[CIE-04]] | README, tests y auditoría final contra la cátedra |
| [[CIE-05]] | Deploy del front en Azure Static Web App |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "CIE"
SORT orden ASC
```
