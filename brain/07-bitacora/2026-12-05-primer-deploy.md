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
- Release #60 con el arreglo:
  - "Deploy backend" aplicó todas las migraciones, publicó y el health check respondió `Healthy`;
  - Thiago entró a la web publicada con el SuperAdmin y anduvo.
- [[deploy]] suma "Costos y cómo apagarla": casi nada consume crédito, y lo que importa es no agotar el límite gratis de la base. La API se puede detener hasta la defensa.
- El `README.md` tiene las URLs publicadas, y [[mobile]] explica cómo apuntar la app del celular a la API de Azure.

## Decisiones

- Ninguna.

## Notas afectadas

- [[BCK-13]], [[deploy]], [[mobile]], [[FIN]], [[FIN-06]]; `README.md`.

## Pendientes

- Probar la app del celular en Expo Go contra la API publicada (Thiago, otro día). Con eso se tildan [[MOB-01]], [[MOB-02]] y el último criterio de [[FIN-06]].
- Si todavía no se hizo, cambiar la contraseña de SQL, que quedó a la vista en una captura ([[deploy]], "Cambiar un secreto").
