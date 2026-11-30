---
tipo: epica
id: BAS
descripcion: "Base de la cátedra (front)"
actualizado: 2026-11-30
---

# BAS — Base de la cátedra (front)

Piezas que la cátedra da por sentadas y el front no tiene: StrictMode, BrowserRouter en main, toasts, modal de confirmación, PageNotFound y validaciones comunes.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[BAS-01]] | StrictMode, BrowserRouter en main.jsx y react-router |
| [[BAS-02]] | Toasts con react-toastify y notifications.js |
| [[BAS-03]] | ConfirmModal con el Modal de react-bootstrap |
| [[BAS-04]] | PageNotFound para la ruta * |
| [[BAS-05]] | helpers/validations.js |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "BAS"
SORT orden ASC
```
