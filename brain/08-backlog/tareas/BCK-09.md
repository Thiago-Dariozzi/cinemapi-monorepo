---
id: BCK-09
titulo: "Autenticación con la estructura de la cátedra"
epica: BCK
tipo: refactor
estado: bloqueada
depende_de: [BCK-01]
orden: 54
archivos: ["backend/WebApi/Security/", "backend/Application/Services/AuthService.cs", "backend/Infrastructure/"]
actualizado: 2026-12-01
---

# BCK-09 — Autenticación con la estructura de la cátedra

Épica: [[BCK]]

## Descripción

La cátedra pone el servicio de autenticación en Infrastructure (`AuthenticationService : ICustomAuthenticationService`), con las opciones en la sección `AuthenticationService` (`SecretForKey`, `Issuer`, `Audience`), la ruta `api/Authentication/login` y un token de 1 h (§8). En el proyecto, `AuthService` está en Application, el token lo arma `JwtTokenGenerator` en `WebApi/Security`, la sección es `Jwt`, la ruta es `api/auth/login` y el token dura 8 h ([[0006-autenticacion-jwt-propio-y-roles]]).

## Criterios de aceptación

- [ ] P-14 respondida: qué partes se adoptan.
- [ ] Si cambia la ruta o la duración: es un cambio de contrato, va con `frontend/src/api/` y [[contrato-api]] en el mismo PR.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/WebApi/Security/`
- `backend/Application/Services/AuthService.cs`
- `backend/Infrastructure/`

## Reglas

- [[catedra-backend]] §3, §8
- [[0006-autenticacion-jwt-propio-y-roles]]
- [[contrato-api]]

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-14 ([[preguntas-abiertas]]). La recomendación está ahí.
- PR:
