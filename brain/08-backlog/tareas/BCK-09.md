---
id: BCK-09
titulo: "Autenticación con la estructura de la cátedra"
epica: BCK
tipo: refactor
estado: pendiente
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

- [x] P-14 respondida: se adopta a medias ([[0025-back-que-se-toma-de-la-catedra]]).
- [ ] La generación del token (`JwtTokenGenerator` y sus opciones) pasa de `WebApi/Security` a Infrastructure, detrás de la interfaz de Application (`ITokenGenerator`), como pide la cátedra §3 y §8.
- [ ] No cambian la ruta `api/auth/login`, la sección `Jwt` de la configuración ni el vencimiento de 8 h (contrato con el front y user-secrets).
- [ ] `LayerDependencyTests` y `DependencyInjectionTests` siguen en verde; [[backend]] actualizado.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/WebApi/Security/`
- `backend/Application/Services/AuthService.cs`
- `backend/Infrastructure/`

## Reglas

- [[0025-back-que-se-toma-de-la-catedra]]
- [[catedra-backend]] §3, §8
- [[0006-autenticacion-jwt-propio-y-roles]]
- [[contrato-api]]

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Decidido en [[0025-back-que-se-toma-de-la-catedra]] (P-14).
- PR:
