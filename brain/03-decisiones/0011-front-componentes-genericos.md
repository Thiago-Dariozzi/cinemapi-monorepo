---
tipo: adr
id: "0011"
estado: aceptada
area: stack
fecha: 2026-10-26
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0011 — Front: genéricos EntityForm / EntityCard / EntityGrid

## Contexto

Feedback del profesor (punto 4): los formularios, las cards y los dashboards de cada entidad eran casi iguales.

## Decisión

Los ABM usan `EntityForm`, `EntityCard`, `EntityGrid` y `useEntityCrud` con un archivo de configuración de campos. Si a un genérico le falta algo, se extiende, no se copia. Al migrar a react-bootstrap ([[0016-front-ui-con-react-bootstrap]]) los genéricos se reescriben por dentro, pero se mantienen.

## Alternativas descartadas

- Un formulario por entidad con un `useState` por input, como en los apuntes: vuelve a duplicar lo que el profesor pidió unificar.

## Consecuencias

Dentro de cada genérico los inputs siguen siendo controlados (§5), con un único estado de formulario.
