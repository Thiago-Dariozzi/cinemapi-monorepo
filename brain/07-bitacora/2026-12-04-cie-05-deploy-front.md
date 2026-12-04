---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — CIE-05: deploy del front en Azure

## Qué se hizo

- Thiago creó en Azure todos los recursos (API, base, Key Vault, identidad para GitHub y Static Web App) y el environment `production` de GitHub, con la extensión de Claude en el navegador. Lo que quedó está en [[deploy]].
- [[CIE-05]]:
  - `.github/workflows/deploy-frontend.yml` hace el build con `VITE_API_URL` del environment y sube `frontend/dist` a la Static Web App;
  - `frontend/public/staticwebapp.config.json` tiene el `navigationFallback` para que las rutas de react-router no den 404 al recargar.
- El build de producción se probó con `vite preview` contra la API local.

## Decisiones

- Ninguna nueva: se aplica [[0028-deploy-en-azure]].

## Notas afectadas

- [[CIE-05]], [[deploy]], [[frontend]], [[FIN]]; `README.md` y `frontend/README.md`.

## Pendientes

- Release `dev` → `main` y primer deploy: primero "Deploy backend" y después "Deploy frontend" ([[FIN-06]]).
- Cambiar la contraseña de SQL, que quedó a la vista en una captura ([[deploy]], "Cambiar un secreto").
