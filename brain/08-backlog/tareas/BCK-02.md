---
id: BCK-02
titulo: "dotnet-ef como herramienta local del repo"
epica: BCK
tipo: chore
estado: pendiente
depende_de: [BCK-01]
orden: 47
archivos: ["backend/.config/dotnet-tools.json", "backend/README.md", "README.md", "brain/04-arquitectura/backend.md"]
actualizado: 2026-12-01
---

# BCK-02 — dotnet-ef como herramienta local del repo

Épica: [[BCK]]

## Descripción

Hoy el README pide instalar `dotnet-ef` como herramienta global. La cátedra lo usa como herramienta **local**, con un manifiesto en el repo y `dotnet tool restore` ([[catedra-backend]] §2 y §7). Así todos usan la misma versión sin instalar nada a mano ([[dotnet-oficial]], herramientas locales).

## Criterios de aceptación

- [ ] Manifiesto `backend/.config/dotnet-tools.json` (creado con `dotnet new tool-manifest`) con `dotnet-ef` 10.x.
- [ ] `backend/README.md` y el `README.md` de la raíz usan `dotnet tool restore` en lugar de `dotnet tool install --global`.
- [ ] Los comandos de migraciones de [[backend]] siguen funcionando con la herramienta local (`dotnet ef migrations add` y `dotnet ef database update` desde `backend/`).
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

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

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La cátedra pone `dotnet-tools.json` en la raíz; la documentación oficial lo crea en `.config/`. Se usa `.config/` dentro de `backend/`, que es desde donde se corren los comandos.
- El script del entorno de Claude en la nube instala `dotnet-ef` aparte; cuando esto se mergee, se puede cambiar por `dotnet tool restore`.
- PR:
