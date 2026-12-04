---
id: REV-08
titulo: "Revisar archivo por archivo: frontend: componentes genéricos y layout"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 76
archivos: ["frontend/src/components/ui", "frontend/src/components/common", "frontend/src/components/routes", "frontend/src/components/layout"]
actualizado: 2026-12-03
---

# REV-08 — Revisar archivo por archivo: frontend: componentes genéricos y layout

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `frontend/src/components/ui, frontend/src/components/common, frontend/src/components/routes, frontend/src/components/layout` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
- **Código de más:** estado de React que nadie actualiza, validaciones que ya hace el framework o el back, manejadores propios de algo que ya viene (errores, 404), abstracciones con un solo uso, código muerto.
- **Errores:** casos borde, `null`, async sin `await`, errores tragados (`console.error` sin aviso al usuario), fechas y zonas horarias.
- **Malas prácticas de la cátedra:** [[catedra-frontend]] §13 y [[catedra-backend]] §14 (qué evitar).
- **Estilo:** nombres, comentarios ([[0026-back-comentarios-puntuales-en-ingles]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]), duplicación.
- **Tests:** que el comportamiento del archivo esté cubierto.

## Criterios de aceptación

- [ ] Cada archivo de la lista revisado y tildado.
- [ ] Hallazgos corregidos o anotados como tareas `fix`.
- [ ] DoD de la carpeta en verde.

### Archivos a revisar

- [ ] `frontend/src/components/layout/appLayout/AppLayout.jsx`
- [ ] `frontend/src/components/layout/publicLayout/PublicLayout.jsx`
- [ ] `frontend/src/components/layout/sidebar/Sidebar.jsx`
- [ ] `frontend/src/components/ui/entityGrid/EntityGrid.jsx`
- [ ] `frontend/src/components/ui/entityGrid/EntityGrid.test.jsx`
- [ ] `frontend/src/components/ui/loadingState/LoadingState.jsx`
- [ ] `frontend/src/components/ui/loadingState/LoadingState.test.jsx`
- [ ] `frontend/src/components/ui/errorState/ErrorState.jsx`
- [ ] `frontend/src/components/ui/errorState/ErrorState.test.jsx`
- [ ] `frontend/src/components/ui/emptyState/EmptyState.jsx`
- [ ] `frontend/src/components/ui/emptyState/EmptyState.test.jsx`
- [ ] `frontend/src/components/ui/confirmModal/ConfirmModal.jsx`
- [ ] `frontend/src/components/ui/confirmModal/ConfirmModal.test.jsx`
- [ ] `frontend/src/components/ui/pageNotFound/PageNotFound.jsx`
- [ ] `frontend/src/components/ui/pageNotFound/PageNotFound.test.jsx`
- [ ] `frontend/src/components/ui/entityCard/EntityCard.jsx`
- [ ] `frontend/src/components/ui/entityCard/EntityCard.test.jsx`
- [ ] `frontend/src/components/ui/entityForm/EntityForm.helpers.js`
- [ ] `frontend/src/components/ui/entityForm/EntityForm.helpers.test.js`
- [ ] `frontend/src/components/ui/entityForm/EntityForm.jsx`
- [ ] `frontend/src/components/ui/entityForm/EntityForm.test.jsx`
- [ ] `frontend/src/components/ui/fieldInput/FieldInput.helpers.js`
- [ ] `frontend/src/components/ui/fieldInput/FieldInput.helpers.test.js`
- [ ] `frontend/src/components/ui/fieldInput/FieldInput.jsx`
- [ ] `frontend/src/components/ui/fieldInput/FieldInput.test.jsx`
- [ ] `frontend/src/components/ui/notifications.js`
- [ ] `frontend/src/components/ui/notifications.test.jsx`

## Archivos

- `frontend/src/components/ui`
- `frontend/src/components/common`
- `frontend/src/components/routes`
- `frontend/src/components/layout`

## Reglas

- [[catedra-frontend]]
- [[catedra-backend]]
- [[react-oficial]]
- [[dotnet-oficial]]

## Depende de

- [[FIN-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La lista se generó el 2026-12-02 con `git ls-files`. Antes de empezar, regenerarla: la épica [[FIN]] cambia archivos.
- Bloqueada hasta cerrar la entrega final ([[FIN-06]]).
- Hallazgo 9 de la auditoría de [[CIE-04]] (`auditoria-frontend-2026-12-04`): `Sidebar` empieza con `if (!user) return null;`, pero `AppLayout` solo se monta dentro de `Protected`. Ver si es código de más y borrarlo.
- PR:
