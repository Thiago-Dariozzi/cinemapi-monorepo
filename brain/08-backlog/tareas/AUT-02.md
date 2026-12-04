---
id: AUT-02
titulo: "Protected con Outlet y rutas privadas anidadas"
epica: AUT
tipo: refactor
estado: en revision
depende_de: [AUT-01]
orden: 13
archivos: ["frontend/src/components/auth/protected/Protected.jsx", "frontend/src/components/auth/protected/Protected.test.jsx", "frontend/src/App.jsx"]
actualizado: 2026-12-04
---

# AUT-02 — Protected con Outlet y rutas privadas anidadas

Épica: [[AUT]]

## Descripción

La cátedra protege las rutas con un `<Route>` sin path cuyo elemento devuelve `<Outlet />` o `<Navigate to="/login" replace />` (§7).

## Criterios de aceptación

- [x] `components/auth/protected/Protected.jsx` con la prop `roles` opcional: sin sesión → `/login` con `state.from`; con un rol sin permiso → su home.
- [x] `App.jsx`: `/admin/*` y `/panel/*` anidadas en `<Route element={<Protected roles={...} />}>`.
- [x] Los tests de rutas por rol siguen pasando (adaptados al provider).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/auth/ProtectedRoute.jsx` → `frontend/src/components/auth/protected/Protected.jsx`
- `frontend/src/auth/ProtectedRoute.test.jsx` → `frontend/src/components/auth/protected/Protected.test.jsx`
- `frontend/src/App.jsx`

## Reglas

- [[catedra-frontend]] §7

## Depende de

- [[AUT-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/AUT-02.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/catedra-frontend.md` (§7)
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md` (rutas protegidas con `Outlet`)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npm run lint` sin errores, `npm run build` y `npm run test` 111/111. Los tests de rutas por rol se adaptaron a rutas anidadas y suman dos casos: Admin en Ventas y `Protected` sin `roles`.
- Con Playwright contra la API real:
  - sin sesión, `/panel/mis-entradas` → `/login`; al ingresar como cliente vuelve a `/panel/mis-entradas`;
  - cliente en `/admin/ventas` → `/cartelera`;
  - Admin: `/admin/ventas` entra; `/admin/cargos`, `/admin/administradores` y `/panel/mis-entradas` → `/admin/peliculas`;
  - SuperAdmin: entra a `/admin/cargos` y `/admin/administradores`;
  - una ruta que no existe sigue mostrando `PageNotFound`. Sin errores en la consola.

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/panel/mis-entradas` sin sesión | Abrir la URL e ingresar con `cliente@cinemapi.com` | Pasa por `/login` y vuelve a "Mis entradas" |
| 2 | `/admin/cargos` | Ingresar como Admin (`admin@cinemapi.com`) y abrir la URL | Lo manda a `/admin/peliculas` |
| 3 | `/admin/cargos` | Ingresar como SuperAdmin y abrir la URL | Se ve "Cargos" |

Mirar en el código:

- `frontend/src/components/auth/protected/Protected.jsx`: devuelve `<Outlet />` o `<Navigate replace />`.
- `frontend/src/App.jsx`: `/admin` y `/panel` dentro de `<Route element={<Protected roles={...} />}>`, y Administradores y Cargos en una anidada de SuperAdmin.

## Notas

- `Protected` redirige igual que `ProtectedRoute`: sin sesión, al login con `state.from` (ruta y query); con un rol sin permiso, a `homePathFor(rol)`. Lo único que cambia es que devuelve `<Outlet />` en lugar de `children`.
- Administradores y Cargos quedan en un `<Route element={<Protected roles={[ROLES.superAdmin]} />}>` dentro de `/admin`, así no se repite el `Protected` en cada una.
- `Login` y `Register` siguen en `src/auth/`; se mudan en [[AUT-03]].
- También pasan a `hecha` [[BCK-03]], [[BCK-04]] y [[GEN-04]] (mergeadas el 2026-12-03), y se actualiza la tabla de [[FIN]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/37
