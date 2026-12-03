---
tipo: adr
id: "0008"
estado: reemplazada
area: stack
fecha: 2026-10-26
reemplaza:
reemplazada_por: "0029"
actualizado: 2026-12-02
---

# ADR-0008 — Errores de la API como ProblemDetails

## Contexto

El front necesita mensajes claros en español y un formato de error único para mostrarlos.

## Decisión

Las excepciones de dominio se traducen a ProblemDetails en `GlobalExceptionHandler` (404 / 409 / 400 / 401 / 403). El mensaje para el usuario va en `detail`, y las validaciones devuelven `errors`. El front los lee con `readApiError` y los muestra tal cual.

## Alternativas descartadas

- Un formato de error propio: ProblemDetails es el estándar que trae ASP.NET Core.

## Consecuencias

Ver [[contrato-api]].
