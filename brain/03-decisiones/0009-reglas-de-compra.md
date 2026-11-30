---
tipo: adr
id: "0009"
estado: aceptada
area: producto
fecha: 2026-10-27
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0009 — Reglas de compra y cancelación

## Contexto

La compra de entradas es el flujo principal y tiene casos de borde: carreras por una butaca, cancelaciones y cambios de precio.

## Decisión

De 1 a 10 butacas por compra. Solo para funciones que no empezaron, de películas en cartelera y en salas activas. La carrera por una butaca la decide un índice único filtrado (409). Los importes y el cargo vigente quedan fijos en la compra. El cliente cancela las suyas hasta 2 h antes; el staff cancela cualquiera y siempre. Lo vendido se protege: una función con ventas no se borra ni cambia de hora, sala o película.

## Alternativas descartadas

- Recalcular los importes al consultar: los reportes dejarían de cerrar.

## Consecuencias

Ver [[reglas-de-compra]].
