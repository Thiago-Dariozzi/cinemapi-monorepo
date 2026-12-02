---
tipo: epica
id: GEN
descripcion: "Componentes genéricos con react-bootstrap"
actualizado: 2026-11-30
---

# GEN — Componentes genéricos con react-bootstrap

Reescribir por dentro EntityForm, EntityCard, EntityGrid, FieldInput y los hooks de datos con react-bootstrap y toasts, sin perder la API que usan las entidades.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[GEN-01]] | FieldInput y FieldBody con Form de react-bootstrap |
| [[GEN-02]] | EntityForm con Form y Button |
| [[GEN-03]] | EntityCard con Card, Badge y ConfirmModal |
| [[GEN-04]] | EntityGrid con Row/Col y estados de carga, vacío y error |
| [[GEN-05]] | Hooks de datos con toasts (sin fallos silenciosos) |
| [[GEN-06]] | Tema oscuro de Bootstrap en toda la app |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "GEN"
SORT orden ASC
```
