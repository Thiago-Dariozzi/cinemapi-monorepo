---
id: CIE-04
titulo: "README, tests y auditoría final contra la cátedra"
epica: CIE
tipo: docs
estado: pendiente
depende_de: [CIE-01, CIE-02, CIE-03]
orden: 39
archivos: ["frontend/README.md", "brain/04-arquitectura/frontend.md"]
actualizado: 2026-11-30
---

# CIE-04 — README, tests y auditoría final contra la cátedra

Épica: [[CIE]]

## Descripción

Cerrar la migración: el README describe la estructura nueva, la tabla "Hoy → Objetivo" de [[frontend]] queda vacía y se audita con `/auditar-frontend` contra [[catedra-frontend]].

## Criterios de aceptación

- [ ] README del front actualizado.
- [ ] Tabla "Hoy → Objetivo" sin filas pendientes.
- [ ] Auditoría sin hallazgos altos; lo que quede, como tareas nuevas.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/README.md`
- `brain/04-arquitectura/frontend.md`

## Reglas

- [[catedra-frontend]] §13

## Depende de

- [[CIE-01]]
- [[CIE-02]]
- [[CIE-03]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
