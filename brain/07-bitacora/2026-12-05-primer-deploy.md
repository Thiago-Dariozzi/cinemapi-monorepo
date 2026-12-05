---
tipo: sesion
actualizado: 2026-12-05
---

# 2026-12-05 — Primer deploy en Azure

## Qué se hizo

- Release `dev` → `main` (#58) como ensayo del deploy.
- **Deploy frontend** terminó bien.
- **Deploy backend** falló en "Migraciones" con `NETSDK1004`: `dotnet ef` necesita `obj/project.assets.json`, que en un checkout limpio no existe. En local no se veía porque `obj/` ya estaba.
- Arreglo: `dotnet restore` después de `dotnet tool restore` en `deploy-backend.yml`, como el ejemplo de la cátedra (§11). Se probó en un checkout limpio de `dev` contra SQL Server: las migraciones corren.
- El paso "Cerrar el firewall" corrió igual, así que no quedó abierta ninguna regla.

## Decisiones

- Ninguna.

## Notas afectadas

- [[BCK-13]].

## Pendientes

- Nuevo release a `main` con el arreglo, y comprobar `/api/health`, el login y el CORS desde la web publicada ([[deploy]]).
