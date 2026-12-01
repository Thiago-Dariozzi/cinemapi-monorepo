---
id: BCK-05
titulo: "Contraseñas con BCrypt"
epica: BCK
tipo: refactor
estado: bloqueada
depende_de: [BCK-01]
orden: 50
archivos: ["backend/Infrastructure/Security/PasswordHasherAdapter.cs", "backend/Infrastructure/Data/DataInitializer.cs", "backend/CinemAPI.Tests/"]
actualizado: 2026-12-01
---

# BCK-05 — Contraseñas con BCrypt

Épica: [[BCK]]

## Descripción

La cátedra guarda las contraseñas con BCrypt (`BCrypt.Net-Next`, §8). El proyecto usa `PasswordHasher<User>` (PBKDF2), según [[0006-autenticacion-jwt-propio-y-roles]], que es lo que documenta Microsoft ([[dotnet-oficial]]).

## Criterios de aceptación

- [ ] P-10 respondida. Si se adopta BCrypt: ADR nuevo que reemplaza la parte de contraseñas del 0006.
- [ ] Paquete `BCrypt.Net-Next` (de la cátedra §2) en `Infrastructure`.
- [ ] Las contraseñas ya guardadas siguen funcionando: al ingresar se verifican con el formato viejo y se vuelven a guardar con BCrypt.
- [ ] Tests del hash nuevo y de la migración de hashes viejos.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Infrastructure/Security/PasswordHasherAdapter.cs`
- `backend/Infrastructure/Data/DataInitializer.cs`
- `backend/CinemAPI.Tests/`

## Reglas

- [[catedra-backend]] §2, §8
- [[0006-autenticacion-jwt-propio-y-roles]]
- [[dotnet-oficial]] (hash de contraseñas)

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-10 ([[preguntas-abiertas]]). La recomendación está ahí.
- PR:
