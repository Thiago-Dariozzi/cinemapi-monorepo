---
tipo: adr
id: "0012"
estado: aceptada
area: proceso
fecha: 2026-10-26
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0012 — Front: sin estilos inline ni comentarios en español

## Contexto

Feedback del profesor (puntos 1 y 2).

## Decisión

En el front no se usa `style={{...}}` (todo va con clases de Bootstrap o CSS) y el código no lleva comentarios en español. Para el mobile, la cátedra pide `StyleSheet.create`, también sin inline.

## Alternativas descartadas

- (ninguna planteada)

## Consecuencias

Los comentarios en español que quedan (`App.jsx`, `MovieFunctionsPanel.jsx` y los tests) se sacan con la regla boy scout. Para el back está pendiente ([[preguntas-abiertas]] P-03).
