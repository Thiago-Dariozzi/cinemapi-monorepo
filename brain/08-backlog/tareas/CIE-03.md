---
id: CIE-03
titulo: "index.css: borrar lo que ya no se usa"
epica: CIE
tipo: chore
estado: pendiente
depende_de: [ENT-06, PAG-07]
orden: 38
archivos: ["frontend/src/index.css"]
actualizado: 2026-11-30
---

# CIE-03 — index.css: borrar lo que ya no se usa

Épica: [[CIE]]

## Descripción

Después de pasar a react-bootstrap, quedan en `index.css` (1665 líneas) solo las clases que se siguen usando.

## Criterios de aceptación

- [ ] Cada clase que queda tiene al menos un uso (verificado con `grep`).
- [ ] Variables de color unificadas con las de Bootstrap cuando se pueda.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/index.css`

## Reglas

- [[0016-front-ui-con-react-bootstrap]]

## Depende de

- [[ENT-06]]
- [[PAG-07]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
