---
id: GEN-02
titulo: "EntityForm con Form y Button"
epica: GEN
tipo: refactor
estado: pendiente
depende_de: [GEN-01]
orden: 19
archivos: ["frontend/src/components/common/EntityForm.jsx"]
actualizado: 2026-11-30
---

# GEN-02 — EntityForm con Form y Button

Épica: [[GEN]]

## Descripción

Reescribir `EntityForm` con `Card` + `Form onSubmit` + `Button type="submit"`, manteniendo sus props ([[0011-front-componentes-genericos]]).

## Criterios de aceptación

- [ ] Se mueve a `components/ui/entityForm/EntityForm.jsx`.
- [ ] Grupos de campos con `Row` / `Col`; sin la `key` con índice (hoy `EntityForm.jsx:82`).
- [ ] Al enviar con errores, el foco va al primer campo inválido (`useRef`).
- [ ] El formulario no se limpia si el envío falla; se limpia si sale bien (`resetOnSuccess`).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/EntityForm.jsx`

## Reglas

- [[catedra-frontend]] §4, §5
- [[react-oficial]] (refs)

## Depende de

- [[GEN-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
