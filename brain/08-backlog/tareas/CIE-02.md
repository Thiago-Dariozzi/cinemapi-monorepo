---
id: CIE-02
titulo: "utils y helpers revisados"
epica: CIE
tipo: refactor
estado: pendiente
depende_de: [PAG-06]
orden: 37
archivos: ["frontend/src/utils/*.js"]
actualizado: 2026-11-30
---

# CIE-02 — utils y helpers revisados

Épica: [[CIE]]

## Descripción

Revisar `dates`, `money`, `seats` y `formatShowtime`: funciones puras, nombres en inglés y duplicados (`MovieFunctionsPanel` tenía su propio `pad` / `toDateOnlyString`).

## Criterios de aceptación

- [ ] Sin funciones de fecha duplicadas.
- [ ] Tests de `money` y `dates`.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/utils/*.js`

## Reglas

- [[catedra-frontend]] §3

## Depende de

- [[PAG-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
