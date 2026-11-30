---
tipo: adr
id: "0004"
estado: aceptada
area: proceso
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0004 — Ramas: main estable, dev de trabajo diario

## Contexto

El equipo quiere que `main` quede limpia (lo que se muestra o se entrega) y que el trabajo diario no la ensucie.

## Decisión

`main` solo recibe merges desde `dev`, cada bastante tiempo y con todo en verde, por PR `release: ...`. `dev` integra el trabajo diario. Cada tarea del backlog sale de `dev` en su rama (`<id>-<descripcion>`, por ejemplo `bas-02-toasts`) y vuelve a `dev` por PR. Nunca se hace commit directo en `main`. La única excepción fue la carga inicial de la estructura (FND-01 a FND-03).

## Alternativas descartadas

- Trabajar todo en `main`: la deja inestable.
- Git Flow completo (release/hotfix): demasiado para un equipo de dos.

## Consecuencias

Ver [[como-trabajar]]. Cuando exista CI ([[FND-04]]), los PR a `dev` y a `main` lo necesitan en verde.
