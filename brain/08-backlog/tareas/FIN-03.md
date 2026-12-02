---
id: FIN-03
titulo: "Back: la seguridad en una sola carpeta"
epica: FIN
tipo: refactor
estado: pendiente
depende_de: [FIN-01]
orden: 65
archivos: ["backend/WebApi/Security/", "backend/Infrastructure/Security/", "backend/Application/Interfaces/", "backend/WebApi/Program.cs"]
actualizado: 2026-12-02
---

# FIN-03 — Back: la seguridad en una sola carpeta

Épica: [[FIN]]

## Descripción

Devolución de los profesores (2026-12-01, a Juan y a Thiago): "hay muchas carpetas security por cada capa, se podría hacer una sola". Hoy están `WebApi/Security` (7 archivos) e `Infrastructure/Security`. Thiago confirmó (2026-12-02) juntarlo todo en `Infrastructure/Security`, que es donde la cátedra pone la autenticación (§8). Incluye [[BCK-09]] (el token en Infrastructure).

## Criterios de aceptación

- [ ] ADR nuevo con la ubicación, en el mismo PR.
- [ ] Token JWT, hash de contraseñas, usuario actual, políticas y la configuración del `JwtBearer` en `Infrastructure/Security`; `WebApi` solo lo registra.
- [ ] Sin cambios de contrato: ruta `api/auth`, sección `Jwt` y 8 h ([[0025-back-que-se-toma-de-la-catedra]]).
- [ ] `LayerDependencyTests`, `DependencyInjectionTests` y `AuthorizationTests` en verde; [[backend]] actualizado. [[BCK-09]] se cierra con esta tarea.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/WebApi/Security/`
- `backend/Infrastructure/Security/`
- `backend/Application/Interfaces/`
- `backend/WebApi/Program.cs`

## Reglas

- [[catedra-backend]] §3, §8
- [[0025-back-que-se-toma-de-la-catedra]]

## Depende de

- [[FIN-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
