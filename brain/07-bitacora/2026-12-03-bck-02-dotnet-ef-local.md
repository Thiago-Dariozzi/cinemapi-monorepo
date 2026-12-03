---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — BCK-02: dotnet-ef como herramienta local

## Qué se hizo

- [[BCK-02]]: manifiesto `backend/.config/dotnet-tools.json` con `dotnet-ef` 10.0.13, la misma versión que EF Core. Con `dotnet tool restore` cada máquina usa esa versión, sin instalar nada global, como la cátedra (§2 y §7).
- Los dos README cambian `dotnet tool install --global dotnet-ef` por `dotnet tool restore`.
- Se probaron `database update`, `migrations list`, `migrations add` y `migrations remove` con la herramienta local, contra una base aparte.
- [[BCK-14]] pasó a revisión (PR #32).

## Decisiones

- Ninguna nueva. El manifiesto va en `.config/`, como la documentación oficial, aunque el SDK 10 lo crea en la carpeta actual.

## Notas afectadas

- [[BCK-02]], [[backend]]

## Pendientes

- Cambiar el script del entorno en la nube para que use `dotnet tool restore` cuando esto se mergee.
- Siguen [[BCK-03]] y [[BCK-04]].
