---
name: nueva-pantalla-crud
description: Crea el ABM (alta, listado, edición, baja) de una entidad en frontend/ según la cátedra y los ADR (capa api, useEntityCrud, genéricos EntityForm/EntityCard/EntityGrid con react-bootstrap, toasts, ConfirmModal, carpetas camelCase). Usar cuando se pida una pantalla o sección nueva para una entidad del backend, o invocar con /nueva-pantalla-crud <Entidad>.
argument-hint: "<Entidad> [campos]  (ej. Promotion name percentage)"
---

# /nueva-pantalla-crud

Pedido: `$ARGUMENTS`

Reglas: skill `react-catedra`, `brain/05-catedra/catedra-frontend.md` y `brain/04-arquitectura/frontend.md`. La referencia es Géneros (`components/catalog/genre*`, migrada en [[ENT-01]]), descrita en "Patrón de un ABM" de `brain/04-arquitectura/frontend.md`. Las carpetas PascalCase que quedan (`Movies/`, `Screens/`, `Fees/`, `Users/`) todavía no están migradas: **no se copian**.

## Antes de empezar

- Que exista una tarea en `brain/08-backlog/tareas/` (si no, crearla con `brain/_plantillas/tarea.md`) y marcarla `en curso`.
- Confirmar la forma real del JSON en `backend/Application/DTOs/<Plural>/` y `backend/WebApi/Controllers/`, y actualizar `brain/04-arquitectura/contrato-api.md` si falta. Si el endpoint no existe, es una tarea de back primero.
- Confirmar en qué menú y para qué rol va (`/admin/...` staff o SuperAdmin, `/panel/...` cliente).

## Pasos

1. **`src/api/<entidad>Api.js`**: `getAll<Plural>`, `add<Entidad>`, `update<Entidad>` y `delete<Entidad>` con `request()` de `httpClient.js`. Se mapean campos solo si el back difiere de la UI. En el body del POST nunca van `id` ni `isActive`.
2. **Configuración de campos** (`<area>/<entidad>Fields.js`, sin JSX): `label` en español, `validate` (usando `helpers/validations.js` para lo general), `coerce` para números, `group` para filas y `helpText` si el campo necesita una ayuda. El texto de confirmación también va acá; la vista de la card va en `<Entidad>Card.jsx`, con `Card.Title` y `Card.Text`.
3. **Componentes**, cada uno en su carpeta camelCase dentro del área (ADR-0017):
   - `new<Entidad>/New<Entidad>.jsx` con `EntityForm` y el estado inicial en `New<Entidad>.data.js`;
   - `<entidad>Card/<Entidad>Card.jsx` con `EntityCard`;
   - `<entidad>Container/<Entidad>Container.jsx` con `EntityGrid`;
   - `<entidad>Dashboard/<Entidad>Dashboard.jsx` con `useEntityCrud`, toasts de éxito y error (ADR-0015), `ConfirmModal` para la baja y estados de carga, vacío y error. Raíz `<section>`, no `<main>`.
4. **Ruta** en `App.jsx`, dentro del bloque protegido del rol, y **link** en el Sidebar, con un ícono de `react-bootstrap-icons`.
5. **UI**: react-bootstrap y utilidades; nada de `style={{...}}`; CSS propio solo si no hay alternativa.
6. **Tests**: validaciones de los campos y alta y baja del dashboard con funciones falsas (skill `testing-react`).
7. **Verificar**: `npm run lint`, `npm run build` y `npm run test` desde `frontend/`, y la ruta probada a mano.
8. **Cerrar la tarea** según `brain/como-trabajar.md`, con "Ya verificado" y "Revisión rápida" en el PR y en la tarea (`brain/como-revisar.md`), y la revisión rápida mostrada en el chat antes del merge (ADR-0023).

## Reporte

Archivos creados, ruta nueva, endpoints que consume y cualquier diferencia encontrada con el back.
