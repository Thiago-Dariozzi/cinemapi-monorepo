---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — FIN-03: la seguridad del back en una sola carpeta

## Qué se hizo

- [[FIN-03]], que incluye [[BCK-09]]: los 6 archivos de seguridad de `WebApi/Security` pasaron a `Infrastructure/Security`, junto al hash de contraseñas que ya estaba ahí:
  - `JwtTokenGenerator`, `JwtOptions` y `ClaimNames` (el token);
  - `HttpCurrentUser` (el usuario actual);
  - `Policies` (las políticas);
  - la configuración del `JwtBearer`, ahora `AddSecurity()`.
- `AddInfrastructure()` llama a `AddSecurity()`, y `Program.cs` ya no registra nada de seguridad aparte. El esquema Bearer de OpenAPI quedó en `WebApi/OpenApi`.
- `JwtBearer` pasó de `WebApi` a `Infrastructure`, que ahora referencia el framework de ASP.NET Core. Se quitó `Microsoft.Extensions.Identity.Core`, porque ya viene en ese framework.
- `DependencyInjectionTests` resuelve el grafo real, seguridad incluida.
- Se probó contra la API real: login, 401, 403 por política, token de un usuario dado de baja y OpenAPI.
- El 2026-12-03 también se hizo el primer `release:` de `dev` a `main` (PR #18), anotado en [[2026-12-03-fnd-12-sesiones-en-dev]].

## Decisiones

- [[0030-back-seguridad-en-infrastructure]].

## Notas afectadas

- [[backend]], [[stack]], [[indice-decisiones]], [[FIN-03]], [[BCK-09]], [[REV-04]] y [[REV-05]] (listas de archivos).
- La skill `clean-architecture`, por las carpetas de cada capa.
- En [[backend]] se sacó "excepciones de dominio" de la descripción de `Domain`, que había quedado vieja después de [[FIN-02]].

## Pendientes

- Siguiente: [[FIN-04]].
