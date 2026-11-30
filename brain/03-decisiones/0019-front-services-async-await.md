---
tipo: adr
id: "0019"
estado: aceptada
area: stack
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0019 — Front: funciones de api con async/await y throw

## Contexto

La cátedra propone services que reciben callbacks `onSuccess` / `onError` ([[catedra-frontend]] §6). El programa también enseña promesas y async/await (unidad 4). La capa `api/` ya usa async/await y lanza `Error` con `status`.

## Decisión

Las funciones de `src/api/` devuelven promesas y lanzan errores. El componente hace `try / catch` con `await`, y el `setState` y los toasts quedan en el componente, como pide §6.

## Alternativas descartadas

- Pasar todo a `onSuccess` / `onError`: es un cambio grande sin beneficio, y el patrón actual está en el programa.

## Consecuencias

Se documenta como apartamiento consciente de §6.
