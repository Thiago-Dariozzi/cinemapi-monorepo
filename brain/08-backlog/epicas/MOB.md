---
tipo: epica
id: MOB
descripcion: "Mobile"
actualizado: 2026-12-09
---

# MOB — Mobile

Login real y navegación con pestañas según la unidad 5 de la cátedra.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[MOB-01]] | Login real en la app móvil |
| [[MOB-02]] | Pantallas y pestañas con React Navigation |
| [[MOB-03]] | Pasar la app a Expo SDK 58 para Expo Go en iPhone |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "MOB"
SORT orden ASC
```
