---
id: BCK-02
titulo: "dotnet-ef como herramienta local del repo"
epica: BCK
tipo: chore
estado: en revision
depende_de: [BCK-01]
orden: 47
archivos: ["backend/.config/dotnet-tools.json", "backend/README.md", "README.md", "brain/04-arquitectura/backend.md"]
actualizado: 2026-12-03
---

# BCK-02 — dotnet-ef como herramienta local del repo

Épica: [[BCK]]

## Descripción

Hoy el README pide instalar `dotnet-ef` como herramienta global. La cátedra lo usa como herramienta **local**, con un manifiesto en el repo y `dotnet tool restore` ([[catedra-backend]] §2 y §7). Así todos usan la misma versión sin instalar nada a mano ([[dotnet-oficial]], herramientas locales).

## Criterios de aceptación

- [x] Manifiesto `backend/.config/dotnet-tools.json` (creado con `dotnet new tool-manifest`) con `dotnet-ef` 10.0.13, la misma versión que los paquetes de EF Core.
- [x] `backend/README.md` y el `README.md` de la raíz usan `dotnet tool restore` en lugar de `dotnet tool install --global`.
- [x] Los comandos de migraciones de [[backend]] siguen funcionando con la herramienta local (`dotnet ef migrations add` y `dotnet ef database update` desde `backend/`).
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/.config/dotnet-tools.json`
- `backend/README.md`
- `README.md`
- `brain/04-arquitectura/backend.md`

## Reglas

- [[catedra-backend]] §2, §7
- [[dotnet-oficial]] (herramientas locales, migraciones)

## Depende de

- [[BCK-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/BCK-02.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/catedra-backend.md` (§2 stack y §7 migraciones)
- `brain/05-catedra/dotnet-oficial.md` (herramientas locales)
- `brain/04-arquitectura/backend.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/04-arquitectura/stack.md`
- https://learn.microsoft.com/en-us/dotnet/core/tools/local-tools-how-to-use (dónde va el manifiesto)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `dotnet tool restore` desde `backend/` → "Restore was successful". `dotnet tool list` muestra `dotnet-ef` 10.0.13 con el manifiesto `backend/.config/dotnet-tools.json`.
- Con un `dotnet-ef` 10.0.15 instalado global en la misma máquina, `dotnet ef --version` desde `backend/` responde 10.0.13: gana la herramienta local.
- Contra una base aparte en un SQL Server local, todo con la herramienta local:
  - `dotnet ef database update -p Infrastructure -s WebApi` crea la base y aplica las migraciones;
  - `dotnet ef migrations list` las lista;
  - `dotnet ef migrations add` genera una migración, que sale vacía porque el modelo coincide con las migraciones;
  - `dotnet ef migrations remove` la borra.
  - La migración de prueba no se commiteó y la base se borró con `dotnet ef database drop`.
- `dotnet build CinemAPI.slnx` sin warnings, `dotnet format CinemAPI.slnx --verify-no-changes` sin cambios y `dotnet test CinemAPI.slnx` 366/366 (integración contra SQL Server local, sin commitear el cambio de conexión).
- No verificado: los pasos del README en Windows con LocalDB. Los prueba Thiago.

### Revisión rápida

Para probar:

1. En `backend/`, correr `dotnet tool restore` y después `dotnet ef --version`: tiene que decir 10.0.13 aunque tengas otra versión global.
2. `dotnet ef database update -p Infrastructure -s WebApi`: responde "Done." o "No migrations were applied", sin errores.

Para mirar:

1. `backend/.config/dotnet-tools.json`: `dotnet-ef` en 10.0.13, igual que los paquetes de EF Core.
2. `backend/README.md`: "Requisitos" y "Base de datos y arranque".

## Notas

- La cátedra pone `dotnet-tools.json` en la raíz; la documentación oficial lo crea en `.config/`. Se usa `.config/` dentro de `backend/`, que es desde donde se corren los comandos.
- En el SDK 10.0.115, `dotnet new tool-manifest` creó el archivo en la carpeta actual (`backend/dotnet-tools.json`), no en `.config/`. Se movió a `.config/`, como dicen la documentación oficial y el criterio. `dotnet` lo encuentra en las dos ubicaciones.
- La versión del manifiesto sigue a la de EF Core: si se suben los paquetes, se sube también `dotnet-ef` (anotado en la skill `efcore-data`).
- El script del entorno de Claude en la nube instala `dotnet-ef` aparte. Cuando esto se mergee, se puede cambiar por `dotnet tool restore`.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/33
