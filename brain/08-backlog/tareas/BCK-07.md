---
id: BCK-07
titulo: "Inyección por constructor con campos private readonly"
epica: BCK
tipo: refactor
estado: pendiente
depende_de: [BCK-01]
orden: 52
archivos: ["backend/Application/Services/", "backend/Infrastructure/Repositories/", "backend/WebApi/Controllers/"]
actualizado: 2026-12-01
---

# BCK-07 — Inyección por constructor con campos private readonly

Épica: [[BCK]]

## Descripción

La cátedra inyecta por constructor en campos `private readonly` con guion bajo (`_repo`, `_context`, §4). El proyecto usa constructores primarios de C# 12 en 31 clases (servicios, repositorios, controllers y seguridad), que Microsoft muestra para la inyección ([[dotnet-oficial]]).

## Criterios de aceptación

- [x] P-12 respondida: se adopta la cátedra ([[0025-back-que-se-toma-de-la-catedra]]).
- [ ] La regla va a [[backend]] y a la skill `dotnet-csharp`.
- [ ] Servicios, repositorios y controllers con constructor explícito y campos `private readonly _x`. Sin cambios de comportamiento.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Application/Services/`
- `backend/Infrastructure/Repositories/`
- `backend/WebApi/Controllers/`

## Reglas

- [[0025-back-que-se-toma-de-la-catedra]]
- [[catedra-backend]] §4
- [[dotnet-oficial]] (constructores primarios)

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Decidido en [[0025-back-que-se-toma-de-la-catedra]] (P-12).
- PR:
