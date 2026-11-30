---
tipo: adr
id: "0007"
estado: aceptada
area: producto
fecha: 2026-10-26
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0007 — Baja lógica con IsActive en todas las entidades

## Contexto

Las compras referencian funciones, películas y usuarios: borrarlos rompería el historial y los reportes.

## Decisión

Borrar es `IsActive = false`, y un filtro global (`HasQueryFilter`) lo oculta. Donde hace falta ver lo dado de baja se usa `IgnoreQueryFilters()` con un comentario (ventas, reportes, listado de usuarios). Solo los usuarios se pueden reactivar.

## Alternativas descartadas

- Borrado físico: rompe el historial.

## Consecuencias

`Movie.IsShowing` (en cartelera) y `Fee.IsCurrent` (vigente) son otra cosa: no confundirlos con `IsActive` ([[glosario]]).
