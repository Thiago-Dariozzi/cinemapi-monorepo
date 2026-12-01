---
tipo: sesion
actualizado: 2026-12-01
---

# 2026-12-01 — BCK-01: el back contra la cátedra de backend

## Qué se hizo

- Thiago subió los apuntes de la cátedra de backend (CLAUDE.md armado con el Notion, los apuntes y los repos de referencia). Se guardaron literal en [[catedra-backend]], protegidos contra edición, y se resolvió P-02: la cátedra usa .NET 10 con SQL Server.
- [[BCK-01]]: auditoría del back sección por sección. Cumple capas, repositorio genérico, mapeo manual, JWT, async, CORS y las convenciones de tests; faltan `dotnet-ef` local, `#region` + `health`, y `Trait` + cobertura.
- [[dotnet-oficial]]: 19 reglas de learn.microsoft.com para lo que la cátedra no cubre, cada una con su link (páginas leídas; se permitió el host en el entorno de la nube).
- 12 tareas nuevas: [[BCK-02]] a [[BCK-04]] listas; [[BCK-05]] a [[BCK-13]] bloqueadas por P-10 a P-17 y P-07.
- GEN-03 pasa a `hecha` (PR #11 mergeado). El hook deja afuera las preguntas resueltas para seguir bajo el límite de caracteres.

## Decisiones

- Thiago: los choques entre los apuntes de backend y un ADR o convención ya decidida se resuelven **caso por caso** (preguntas P-10 a P-17). El [[0013-la-catedra-gana-sobre-decisiones-previas]] sigue siendo solo del front.

## Notas afectadas

- [[catedra-backend]], [[dotnet-oficial]], [[preguntas-abiertas]], [[BCK-01]] a [[BCK-13]], [[BCK]], [[backlog]], [[README]], [[backend]], [[GEN-03]].

## Pendientes

- Responder P-10 a P-17 (cada una tiene la recomendación en [[preguntas-abiertas]]).
- Las skills del back (`dotnet-csharp`, `clean-architecture`, `efcore-data`, `testing-dotnet`) todavía no citan [[catedra-backend]]; se actualizan a medida que se decidan las preguntas.
