---
tipo: epica
id: REV
descripcion: "Revisión archivo por archivo"
actualizado: 2026-12-02
---

# REV — Revisión archivo por archivo

Después de la entrega final, revisar cada archivo del proyecto en busca de errores, código de más y malas prácticas. Una tarea por carpeta, con la lista de archivos para tildar.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[REV-01]] | Revisar archivo por archivo: backend/Domain |
| [[REV-02]] | Revisar archivo por archivo: backend/Application (sin DTOs) |
| [[REV-03]] | Revisar archivo por archivo: backend/Application/DTOs |
| [[REV-04]] | Revisar archivo por archivo: backend/Infrastructure |
| [[REV-05]] | Revisar archivo por archivo: backend/WebApi |
| [[REV-06]] | Revisar archivo por archivo: backend/CinemAPI.Tests |
| [[REV-07]] | Revisar archivo por archivo: frontend: api, auth, hooks, utils y helpers |
| [[REV-08]] | Revisar archivo por archivo: frontend: componentes genéricos y layout |
| [[REV-09]] | Revisar archivo por archivo: frontend: componentes de las entidades |
| [[REV-10]] | Revisar archivo por archivo: frontend: pantallas públicas, compras, reportes y raíz |
| [[REV-11]] | Revisar archivo por archivo: mobile |
| [[REV-12]] | Revisar archivo por archivo: configuración y documentación del repo |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "REV"
SORT orden ASC
```
