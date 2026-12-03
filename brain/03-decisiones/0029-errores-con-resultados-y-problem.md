---
tipo: adr
id: "0029"
estado: aceptada
area: stack
fecha: 2026-12-02
reemplaza: "0008"
reemplazada_por:
actualizado: 2026-12-02
---

# ADR-0029 — Errores: el servicio devuelve un resultado y el controller responde con Problem

## Contexto

[[0008-errores-como-problemdetails]] resolvía los errores con 15 excepciones propias en `Domain/Exceptions` y un `GlobalExceptionHandler` que las traducía a 404, 409, 400, 401 y 403. En la devolución del 2026-12-01 los profesores marcaron como error "crear los manejadores de errores personalizados que ya vienen, por ejemplo el 404" ([[devolucion-profesores-2026-12-01]]). La cátedra responde desde el controller con lo que trae ASP.NET Core: `Ok(...)`, `BadRequest(...)`, `NotFound()` ([[catedra-backend]] §5). Thiago eligió el diseño "Resultado simple" el 2026-12-02 ([[FIN-02]]).

## Decisión

- Los servicios devuelven `ServiceResult` (sin valor) o `ServiceResult<T>` (con valor), en `Application/Services`. Un resultado fallido lleva el mensaje para el usuario (`Error`) y el código HTTP (`Status`). Las fábricas son `NotFound`, `InvalidReference` (400), `BadRequest`, `Unauthorized`, `Forbidden` y `Conflict`, y el éxito sale de la conversión implícita del valor o de `ServiceResult.Ok()`.
- El controller responde con lo que trae ASP.NET Core: `Ok(result.Value)`, `CreatedAtAction(...)` o `NoContent()` si salió bien, y `Problem(detail: result.Error, statusCode: result.Status)` si no.
- El JSON de error sigue siendo ProblemDetails, con el mensaje en `detail` (y `errors` en las validaciones del modelo). `AddProblemDetails` + `UseExceptionHandler` + `UseStatusCodePages` quedan para el 500 inesperado, el 401/403 de `[Authorize]` y las rutas inexistentes.
- La violación de un índice único no se convierte en excepción: `IUnitOfWork.TrySaveChangesAsync` devuelve `false` y el servicio responde el mismo 409 que su chequeo previo.
- No hay excepciones propias ni `IExceptionHandler` propio. Un error de programación (algo que no puede pasar) sigue siendo una excepción de .NET y termina en 500.

## Alternativas descartadas

- Mantener las excepciones y el handler global ([[0008-errores-como-problemdetails]]): es justo lo que marcaron los profesores.
- Que el servicio devuelva `null` o `bool` y el controller arme cada mensaje: los mensajes y las reglas quedarían en el controller, que solo tiene que recibir, delegar y devolver ([[catedra-backend]] §5).
- Una librería de resultados (FluentResults, ErrorOr): agrega un paquete para resolver lo que resuelve un record de 15 líneas ([[0005-backend-services-repositories-controllers]]).

## Consecuencias

- Se borran `Domain/Exceptions` (15 archivos), `WebApi/ErrorHandling/GlobalExceptionHandler.cs` y sus tests.
- El contrato no cambia: el front sigue leyendo `detail` y `errors` ([[contrato-api]]). Lo único distinto es `title`: ahora sale el que trae ASP.NET Core ("Not Found", "Conflict"…), y el front no lo usa.
- Los tests de servicios comprueban el estado y el mensaje del resultado con `ResultAssert`, en vez de `Assert.ThrowsAsync`.
- [[backend]], [[contrato-api]] y las skills del back (`dotnet-csharp`, `clean-architecture`, `testing-dotnet`, `efcore-data`, `nueva-entidad`) se actualizan en el mismo PR.
