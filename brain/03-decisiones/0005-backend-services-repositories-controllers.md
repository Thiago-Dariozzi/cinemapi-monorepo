---
tipo: adr
id: "0005"
estado: aceptada
area: stack
fecha: 2026-10-26
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0005 — Back: Services + Repositories + Controllers, sin librerías de arquitectura

## Contexto

El alcance de la materia no justifica MediatR, CQRS ni AutoMapper. Con lo que trae .NET (DataAnnotations, `IExceptionHandler`, ProblemDetails) alcanza, y el código se lee de una pasada.

## Decisión

Clean Architecture con cuatro proyectos (Domain, Application, Infrastructure, WebApi). La regla de dependencias la verifica un test. Un servicio por caso de uso, repositorios con `IBaseRepository<T>`, `IUnitOfWork` y mapeo manual. Nada de MediatR, CQRS, AutoMapper ni FluentValidation.

## Alternativas descartadas

- MediatR / CQRS: más archivos sin beneficio en este alcance.
- AutoMapper: oculta el mapeo y complica la depuración.

## Consecuencias

Ver [[backend]]. Registrado a partir de `backend/CLAUDE.md` de la entrega.
