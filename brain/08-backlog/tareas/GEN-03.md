---
id: GEN-03
titulo: "EntityCard con Card, Badge y ConfirmModal"
epica: GEN
tipo: refactor
estado: en revision
depende_de: [GEN-01, BAS-03]
orden: 20
archivos: ["frontend/src/components/ui/entityCard/EntityCard.jsx", "frontend/src/components/ui/entityCard/EntityCard.test.jsx", "frontend/src/components/ui/fieldInput/FieldInput.helpers.js", "frontend/src/components/Users/UserCard.jsx", "frontend/src/components/Users/userFields.jsx"]
actualizado: 2026-12-01
---

# GEN-03 — EntityCard con Card, Badge y ConfirmModal

Épica: [[GEN]]

## Descripción

Reescribir `EntityCard` con `Card`, `Badge` y `Button`, y confirmar las bajas con `ConfirmModal` en lugar de `window.confirm`.

## Criterios de aceptación

- [x] Se mueve a `components/ui/entityCard/EntityCard.jsx`.
- [x] Borrar y reactivar pasan por `ConfirmModal`.
- [x] `handleStartEdit` / `handleCancelEdit` en lugar de `startEditing` / `cancelEditing` (convención `handleXxx`).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/common/EntityCard.jsx` → `frontend/src/components/ui/entityCard/EntityCard.jsx` (+ `EntityCard.test.jsx`)
- `firstInvalidField` pasa de `ui/entityForm/EntityForm.helpers.js` a `ui/fieldInput/FieldInput.helpers.js` (lo usan el form y la card), con su test
- `frontend/src/components/Users/UserCard.jsx` y `userFields.jsx`: textos de "dar de baja" y "reactivar"
- Imports en `FeeCard`, `GenreCard` y `ScreenCard`

## Reglas

- [[catedra-frontend]] §4, §11
- [[0015-front-notificaciones-toastify-y-confirm-modal]]

## Depende de

- [[GEN-01]]
- [[BAS-03]]

## Cómo revisar

**Notas leídas** (con `/tarea GEN-03`)

- `brain/08-backlog/tareas/GEN-03.md`, [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[catedra-frontend]], [[0015-front-notificaciones-toastify-y-confirm-modal]], [[como-revisar]], [[frontend]], [[testing-frontend]], [[stack]] y [[react-oficial]]. Por el hook: orden de lectura, [[indice-decisiones]] y [[preguntas-abiertas]].

**Ya verificado**

- `npm run lint`, `npm run build` y `npm run test` en verde (65 tests, 9 nuevos en `EntityCard.test.jsx`).
- **Contra el back real** (API en la nube con SQL Server 2025 y el seed, con Playwright): en `/admin/generos` se crea un género, se edita, con el nombre vacío "Guardar" marca el error y lleva el foco a "Nombre", "Cancelar" vuelve a la vista con un solo clic, "Eliminar" abre el modal con "¿Eliminar el género ...?", "Cancelar" no borra y "Sí, deseo eliminarlo" lo borra. En `/admin/clientes`, "Dar de baja" abre "¿Desea darlo de baja?" y "Reactivar" abre "¿Desea reactivarlo?"; los dos funcionan. Ningún `window.confirm` y sin errores en consola.
- **No verificado:** Cargos (`/admin/cargos`, solo SuperAdmin) y Salas; usan el mismo `EntityCard` sin textos propios.

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/generos`, una card | "Eliminar" → "Cancelar" | Se abre el modal "¿Desea eliminarlo?" con el nombre del género; al cancelar no se borra |
| 2 | La misma card | "Editar", borrar el nombre y tocar "Guardar" | Error en rojo y el cursor en "Nombre" |
| 3 | `/admin/clientes`, un cliente | "Dar de baja" → "Sí, dar de baja", después "Reactivar" → "Sí, reactivar" | Pasa a "Dado de baja" y vuelve a "Activo" |

Mirar en el código:

- `frontend/src/components/ui/entityCard/EntityCard.jsx`: `Card` + `Form onSubmit` + `Button`, el `ConfirmModal` para borrar y reactivar, y `handleEditButtonMouseDown`.
- `frontend/src/components/ui/entityCard/EntityCard.test.jsx`: confirmar, cancelar y reactivar.

## Notas

- **Badge:** los estados ("Activo", "Vigente") los dibuja el `renderView` de cada entidad, no el genérico. Pasarlos a `Badge` es de [[ENT-01]] a [[ENT-04]].
- El botón "Guardar" de la card ya no se deshabilita por errores, igual que en [[GEN-02]]: marca todo y enfoca el primer campo inválido.
- **Hallazgo:** al apretar "Guardar" o "Cancelar" con un campo que queda inválido al perder el foco, el mensaje de error aparece, empuja los botones 25 px y el clic se pierde. En la card se evita con `onMouseDown` + `preventDefault` en esos dos botones. En `EntityForm` no se aplicó: ahí, después de un alta exitosa, el foco quedaría en el campo vacío y el siguiente clic mostraría "obligatorio" y correría la grilla. El caso del formulario queda anotado para una tarea `fix`.
- `"Eliminar"` y `"Reactivar"` usan `variant="outline-*"` + `border border-*`: el `.btn { border: none }` de `index.css` les sacaba el borde. Se va con [[CIE-03]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/11
