---
tipo: epica
id: BCK
descripcion: "Backend vs cátedra"
actualizado: 2026-11-30
---

# BCK — Backend vs cátedra

Revisar el back contra los apuntes de la cátedra de backend ([[catedra-backend]]) y alinear lo que se decida. Los choques con ADR se decidieron caso por caso el 2026-12-01 ([[0025-back-que-se-toma-de-la-catedra]]).

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[BCK-01]] | Auditar el back contra la cátedra de backend |
| [[BCK-02]] | dotnet-ef como herramienta local del repo |
| [[BCK-03]] | Program.cs con #region y endpoint health |
| [[BCK-04]] | Tests categorizados con Trait y reporte de cobertura |
| ~~BCK-05~~ | ~~Contraseñas con BCrypt~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| ~~BCK-06~~ | ~~Servicios de aplicación sin interfaz~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| [[BCK-07]] | Inyección por constructor con campos private readonly |
| ~~BCK-08~~ | ~~IBaseRepository con Get, Update y Delete genéricos~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| [[BCK-09]] | Autenticación con la estructura de la cátedra |
| ~~BCK-10~~ | ~~Tests con FluentAssertions, Moq y EF InMemory~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| ~~BCK-11~~ | ~~DTOs en Application/Models con Requests y Responses~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| [[BCK-12]] | API externa con IHttpClientFactory y Polly |
| [[BCK-13]] | Deploy en Azure con GitHub Actions |
| [[BCK-14]] | Comentarios del back: solo los puntuales, en inglés |

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "BCK"
SORT orden ASC
```
