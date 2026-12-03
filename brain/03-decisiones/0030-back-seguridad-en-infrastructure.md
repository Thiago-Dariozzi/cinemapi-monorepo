---
tipo: adr
id: "0030"
estado: aceptada
area: stack
fecha: 2026-12-03
reemplaza:
reemplazada_por:
actualizado: 2026-12-03
---

# ADR-0030 — Back: toda la seguridad en Infrastructure/Security

## Contexto

La seguridad del back estaba repartida en dos carpetas:

- `WebApi/Security` tenía 7 archivos: el token, sus opciones, los nombres de los claims, el usuario actual, las políticas, la configuración del `JwtBearer` y el esquema Bearer de OpenAPI.
- `Infrastructure/Security` tenía el hash de contraseñas.

En la devolución del 2026-12-01 los profesores marcaron "muchas carpetas `Security`, una por capa: se podría hacer una sola" ([[devolucion-profesores-2026-12-01]]). La cátedra pone la autenticación en Infrastructure ([[catedra-backend]] §3 y §8), y [[0025-back-que-se-toma-de-la-catedra]] (P-14) ya había decidido llevar ahí la generación del token ([[BCK-09]]). El 2026-12-02 Thiago confirmó que todo va a `Infrastructure/Security` ([[FIN-03]]).

## Decisión

- Toda la seguridad vive en `Infrastructure/Security`, implementando las interfaces de `Application/Interfaces` (`ITokenGenerator`, `IPasswordHasher` e `ICurrentUser`):
  - `JwtTokenGenerator`, `JwtOptions` y `ClaimNames`: el token.
  - `PasswordHasherAdapter`: el hash de contraseñas.
  - `HttpCurrentUser`: el usuario actual.
  - `Policies`: las políticas.
  - `SecurityServiceCollectionExtensions.AddSecurity()`: la configuración del `JwtBearer` y de las políticas.
- `AddInfrastructure()` llama a `AddSecurity()`. `WebApi` no tiene carpeta `Security`: `Program.cs` registra `AddInfrastructure()`, y los controllers solo usan las constantes de `Policies` en `[Authorize(Policy = ...)]`.
- `Infrastructure` referencia el framework compartido de ASP.NET Core (`FrameworkReference Microsoft.AspNetCore.App`) y el paquete `Microsoft.AspNetCore.Authentication.JwtBearer`, que pasa de `WebApi` a `Infrastructure`. Por el framework compartido sobra el paquete `Microsoft.Extensions.Identity.Core` (`PasswordHasher<User>` ya viene ahí), y se quita.
- El esquema Bearer de OpenAPI (`BearerSecurityTransformer`) documenta la API: queda en `WebApi/OpenApi`.
- No cambia nada del contrato ([[0025-back-que-se-toma-de-la-catedra]]): la ruta `api/auth`, la sección `Jwt` de la configuración, los claims y el vencimiento de 8 h siguen igual.

## Alternativas descartadas

- Juntar todo en `WebApi/Security`: la cátedra pone la autenticación en Infrastructure (§3 y §8), y el hash de contraseñas no es de la capa web.
- Dejar `AddJwtBearer` en `Program.cs`, como en el repo de la cátedra: la configuración del token quedaría partida entre dos capas, que es justo lo que marcaron los profesores.
- Un proyecto `Security` aparte: es una capa más que la cátedra no tiene.

## Consecuencias

- Se cierra [[BCK-09]] junto con [[FIN-03]].
- `DependencyInjectionTests` arma el grafo con `AddInfrastructure()` real, seguridad incluida, sin fakes de `ICurrentUser` ni de `ITokenGenerator`.
- [[backend]] y [[stack]] se actualizan en el mismo PR, y las listas de archivos de [[REV-04]] y [[REV-05]] también.
