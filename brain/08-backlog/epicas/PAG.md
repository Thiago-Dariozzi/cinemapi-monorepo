---
tipo: epica
id: PAG
descripcion: "Páginas y layouts"
actualizado: 2026-11-30
---

# PAG — Páginas y layouts

Cartelera, ficha, compra, mis entradas, ventas, reportes y layouts según la cátedra.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[PAG-01]] | Cartelera según la cátedra |
| [[PAG-02]] | Ficha de película según la cátedra |
| [[PAG-03]] | Compra según la cátedra |
| [[PAG-04]] | Mis entradas según la cátedra |
| [[PAG-05]] | Ventas según la cátedra |
| [[PAG-06]] | Reportes según la cátedra |
| [[PAG-07]] | Layouts sin lazy ni clase, con íconos de react-bootstrap-icons |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "PAG"
SORT orden ASC
```
