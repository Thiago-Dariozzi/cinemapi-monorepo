---
tipo: adr
id: "0018"
estado: aceptada
area: stack
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0018 — Front: sin React.lazy ni error boundary de clase

## Contexto

`RouteErrorBoundary` es un class component, algo que la cátedra prohíbe ([[catedra-frontend]] §1 y §13). React solo permite escribir los error boundaries como clase ([[react-oficial]]), y existe para atrapar errores de `React.lazy`.

## Decisión

Se quitan `React.lazy`, `Suspense`, `LazyOutlet` y `RouteErrorBoundary`. Las pantallas se importan normalmente.

## Alternativas descartadas

- Usar la librería `react-error-boundary`: es una dependencia que no está en la cátedra, para un beneficio menor (el bundle inicial).

## Consecuencias

El JS inicial crece (hoy la cartelera abre con unos 300 kB). Tarea [[PAG-07]].
