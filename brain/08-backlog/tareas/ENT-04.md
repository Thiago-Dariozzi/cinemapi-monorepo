---
id: ENT-04
titulo: "Usuarios (clientes y administradores) según la cátedra"
epica: ENT
tipo: refactor
estado: en revision
depende_de: [ENT-01]
orden: 26
archivos: ["frontend/src/components/catalog/userDashboard/UserDashboard.jsx", "frontend/src/components/catalog/userContainer/UserContainer.jsx", "frontend/src/components/catalog/userCard/UserCard.jsx", "frontend/src/components/catalog/newUser/NewUser.jsx", "frontend/src/components/catalog/userSearch/UserSearch.jsx", "frontend/src/components/catalog/userFields.js"]
actualizado: 2026-12-04
---

# ENT-04 — Usuarios (clientes y administradores) según la cátedra

Épica: [[ENT]]

## Descripción

Igual que [[ENT-01]], para Usuarios. `UserSearch` pasa a `Form` de react-bootstrap.

## Criterios de aceptación

- [x] Mismos criterios que ENT-01: una carpeta camelCase por componente en `components/catalog/`, `userFields.js` sin JSX y `NewUser.data.js`, `<section>`, sin emoji (íconos `People` y `ShieldLock`, los del menú) y estilo de la cátedra.
- [x] Baja y reactivación con `ConfirmModal` y toast. Ya cumplido (auditoría 2026-12-03): `EntityCard` confirma y `useEntityCrud` avisa "Usuario dado de baja" / "Usuario reactivado". Ahora la confirmación nombra al usuario.
- [x] La búsqueda sigue funcionando por nombre o email.
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `components/Users/UserDashboard.jsx` → `frontend/src/components/catalog/userDashboard/UserDashboard.jsx` (+ `UserDashboard.data.js` y test)
- `components/Users/UserContainer.jsx` → `frontend/src/components/catalog/userContainer/UserContainer.jsx`
- `components/Users/UserCard.jsx` → `frontend/src/components/catalog/userCard/UserCard.jsx`
- `components/Users/NewUser.jsx` → `frontend/src/components/catalog/newUser/NewUser.jsx` (+ `NewUser.data.js`)
- `components/Users/UserSearch.jsx` → `frontend/src/components/catalog/userSearch/UserSearch.jsx`
- `components/Users/userFields.jsx` → `frontend/src/components/catalog/userFields.js`
- `frontend/src/App.jsx`: el import
- `frontend/src/index.css`: se borran `.entity-card*`, `.status-pill*` y `.search-bar*`, que quedaron sin uso

## Reglas

- [[ENT-01]]
- [[reglas-de-usuarios-y-roles]]

## Depende de

- [[ENT-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/ENT-04.md`
- `brain/08-backlog/tareas/ENT-01.md` y `ENT-03.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/02-dominio/reglas-de-usuarios-y-roles.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-frontend.md` (§3, §4, §5, §6)
- `brain/05-catedra/react-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 175/175 (6 nuevos en `UserDashboard.test.jsx`, contra un `fetch` falso).
- Con Playwright contra la API real:
  - como Admin en `/admin/clientes` (1280 px y 390 px): título "Clientes" con el ícono `People`; cada card con el email y el `Badge` "Activo"; el menú no muestra "Administradores";
  - el alta rechaza "clave-debil" con el mensaje de mayúscula y minúscula, y con "Clave-12345" crea el cliente y vacía el formulario;
  - buscar por el email lo encuentra; editar el nombre, dar de baja (el modal nombra al usuario), reactivar y volver a dar de baja funcionan con su toast;
  - buscar "zzz-nadie" muestra "Nadie coincide con "zzz-nadie"."; "Limpiar" vacía el campo y vuelve a la lista completa;
  - como SuperAdmin en `/admin/administradores`: título con `ShieldLock`, "Agregar nuevo administrador" y la búsqueda "demo" encuentra a "Admin Demo";
  - en el celular no hay scroll horizontal y los emails largos se cortan dentro de la card. Sin errores en la consola.
- No verificado en el navegador: el estado de error con "Reintentar" y la lista vacía de un rol; los cubren los tests.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/admin/clientes` (Admin) | Mirar la pantalla | Título con ícono (sin emoji), buscador oscuro y cada cliente con su email y el badge verde "Activo" |
| 2 | `/admin/clientes` | Buscar por parte de un email y después "Limpiar" | Quedan solo los que coinciden; "Limpiar" vuelve a la lista completa |
| 3 | `/admin/clientes` | Dar de baja a un cliente y reactivarlo | Cada paso pide confirmación con su nombre, avisa con un toast y el badge pasa a "Dado de baja" y vuelve a "Activo" |
| 4 | `/admin/administradores` (SuperAdmin) | Mirar la pantalla | Mismo diseño con el ícono del escudo y "Agregar nuevo administrador" |

Mirar en el código:

- `frontend/src/components/catalog/userDashboard/UserDashboard.jsx` y `UserDashboard.data.js`: `renderUsers` y los textos e íconos de cada rol.
- `frontend/src/components/catalog/userSearch/UserSearch.jsx`: el buscador con `Form`, `Row` y `Col`.
- `frontend/src/components/catalog/userCard/UserCard.jsx`: el `Badge` de activo y las confirmaciones con el nombre.

## Notas

- Usuarios queda en `catalog/`, el área que [[frontend]] confirmó para las entidades del staff, aunque no sean catálogo de películas: así los cinco ABM siguen el mismo patrón en el mismo lugar.
- A diferencia del catálogo, `GET /api/user` trae también los dados de baja, así que el estado se muestra en un `Badge` y la card de un usuario dado de baja solo ofrece "Reactivar".
- Los textos de cada rol (título, formulario, carga, error, vacío) y el ícono están en `UserDashboard.data.js`; antes el título llevaba emoji y el error decía "¿Está corriendo el backend?".
- La carga se muestra igual que en [[ENT-03]]: solo la primera vez o al reintentar, porque con `reloadAfterMutation` la recarga después de guardar no tiene que tapar la lista. Al buscar, la lista anterior queda hasta que llega la nueva.
- El buscador está fuera de una card, así que lleva `data-bs-theme="dark"` para que el input sea oscuro. "Limpiar" usa `variant="secondary"`, como los otros botones de cancelar.
- Esta rama sale de `dev` después de mergear [[ENT-03]] (#42); en la misma rama, [[ENT-03]] pasa a `hecha`.
- PR: [#43](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/43)
