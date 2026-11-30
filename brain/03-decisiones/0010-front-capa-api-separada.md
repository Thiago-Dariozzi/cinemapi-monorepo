---
tipo: adr
id: "0010"
estado: aceptada
area: stack
fecha: 2026-10-26
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0010 — Front: capa api/ separada de los componentes

## Contexto

Feedback del profesor (ver `_fuentes/frontend-cambios-feedback-profe.md`): había componentes mezclados con las llamadas a la API. La cátedra propone `X.services.js` al lado de cada componente ([[catedra-frontend]] §3 y §6).

## Decisión

Las llamadas al back van **solo** en `frontend/src/api/` (`<entidad>Api.js` + `httpClient.js`). La forma del JSON se adapta solo ahí. Los componentes nunca llaman a `fetch`. El `setState` y los toasts quedan en el componente, como pide §6.

## Alternativas descartadas

- `X.services.js` junto a cada componente, como la cátedra: el profesor ya pidió y aprobó la capa separada, y cambiarla no corrige nada.

## Consecuencias

Es el único apartamiento de la estructura de carpetas de §3. Se mantiene por ser feedback del profesor.
