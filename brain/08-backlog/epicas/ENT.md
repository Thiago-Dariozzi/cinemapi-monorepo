---
tipo: epica
id: ENT
descripcion: "Entidades del staff"
actualizado: 2026-11-30
---

# ENT — Entidades del staff

Llevar cada ABM a la estructura y los componentes de la cátedra, una entidad por tarea.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[ENT-01]] | Géneros según la cátedra (entidad de referencia) |
| [[ENT-02]] | Salas según la cátedra |
| [[ENT-03]] | Cargos según la cátedra |
| [[ENT-04]] | Usuarios (clientes y administradores) según la cátedra |
| [[ENT-05]] | Películas según la cátedra (MovieCard sobre EntityCard) |
| [[ENT-06]] | Funciones: dividir MovieFunctionsPanel y quitar el N+1 |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "ENT"
SORT orden ASC
```
