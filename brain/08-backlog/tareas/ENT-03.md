---
id: ENT-03
titulo: "Cargos según la cátedra"
epica: ENT
tipo: refactor
estado: pendiente
depende_de: [ENT-01]
orden: 25
archivos: ["frontend/src/components/Fees/*"]
actualizado: 2026-11-30
---

# ENT-03 — Cargos según la cátedra

Épica: [[ENT]]

## Descripción

Igual que [[ENT-01]], para Cargos. Se mantiene la recarga de la lista después de cada cambio (marcar uno vigente desmarca al anterior).

## Criterios de aceptación

- [ ] Mismos criterios que ENT-01.
- [ ] Se mantiene el aviso "No hay ningún cargo vigente".
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/Fees/*`

## Reglas

- [[ENT-01]]
- [[reglas-de-catalogo]]

## Depende de

- [[ENT-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
