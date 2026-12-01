---
tipo: epica
id: AUT
descripcion: "Autenticación"
actualizado: 2026-11-30
---

# AUT — Autenticación

Pasar la sesión a AuthContext con jwt-decode, rutas protegidas con Outlet, AuthContainer y contraseña segura en back y front.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[AUT-01]] | AuthContext con jwt-decode |
| [[AUT-02]] | Protected con Outlet y rutas privadas anidadas |
| [[AUT-03]] | AuthContainer + Login y Register |
| [[AUT-04]] | Consumidores del contexto (layouts, perfil, ficha) |
| [[AUT-05]] | Contraseña segura en back y front |
| ~~AUT-06~~ | ~~ThemeContext + ToggleTheme (opcional)~~ descartada ([[0027-front-tema-oscuro-fijo-con-bootstrap]]) |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "AUT"
SORT orden ASC
```
