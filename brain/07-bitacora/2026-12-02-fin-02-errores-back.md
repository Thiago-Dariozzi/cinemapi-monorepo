---
tipo: sesion
actualizado: 2026-12-02
---

# 2026-12-02 — FIN-02: errores del back con lo que trae ASP.NET Core

## Qué se hizo

- [[FIN-02]]: los 9 servicios devuelven `ServiceResult` / `ServiceResult<T>` y los 9 controllers responden `Ok` / `CreatedAtAction` / `NoContent` o `Problem(detail, statusCode)`. Se borraron las 15 excepciones de `Domain/Exceptions`, `GlobalExceptionHandler` y sus tests.
- `IUnitOfWork.TrySaveChangesAsync` reemplaza la traducción del índice único a excepción. Género, usuario, cargo y compra responden el mismo 409 que su chequeo previo.
- Los tests de servicios usan `ResultAssert` en vez de `Assert.ThrowsAsync`. Se probó contra la API real y en el front (géneros y login).

## Decisiones

- [[0029-errores-con-resultados-y-problem]], que reemplaza al [[0008-errores-como-problemdetails]]. Thiago eligió el diseño "Resultado simple".

## Notas afectadas

- [[backend]], [[contrato-api]], [[dotnet-oficial]], [[indice-decisiones]], [[FIN-02]], REV-01, REV-02, REV-05, REV-06.
- Skills `clean-architecture`, `dotnet-csharp`, `efcore-data`, `testing-dotnet`, `nueva-entidad` y el agente `revisor-backend`.

## Pendientes

- `title` de los ProblemDetails de negocio ahora sale en inglés ("Conflict", "Not Found"). El front no lo usa, pero conviene saberlo para la defensa.
- Siguiente: [[FIN-03]] (seguridad en `Infrastructure/Security`).
