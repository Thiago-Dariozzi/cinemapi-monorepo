---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — AUT-02: Protected con Outlet y rutas anidadas

## Qué se hizo

- [[AUT-02]]: `ProtectedRoute` (que envolvía `children`) pasa a `components/auth/protected/Protected.jsx` y devuelve `<Outlet />`, como la cátedra (§7). En `App.jsx`, `/admin` y `/panel` quedan dentro de `<Route element={<Protected roles={...} />}>`, y Administradores y Cargos en una anidada de SuperAdmin.
- Tests adaptados a rutas anidadas, más dos casos (111 en total). Probado por rol con Playwright contra la API.
- Se mergearon #34 ([[BCK-03]]), #35 ([[BCK-04]]) y #36 ([[GEN-04]]): pasan a `hecha`. Las tareas cortas del back de [[FIN]] quedan terminadas.
- `frontend/README.md` estaba desactualizado en la estructura (`common/` ya no existe desde GEN-04): se corrigió.

## Decisiones

- Ninguna nueva.

## Notas afectadas

- [[AUT-02]], [[frontend]], [[testing-frontend]], [[REV-07]], [[FIN]].

## Pendientes

- Sigue [[AUT-03]] (AuthContainer, Login y Register).
