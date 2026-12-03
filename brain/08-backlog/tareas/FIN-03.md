---
id: FIN-03
titulo: "Back: la seguridad en una sola carpeta"
epica: FIN
tipo: refactor
estado: en revision
depende_de: [FIN-01]
orden: 65
archivos: ["backend/WebApi/Security/", "backend/Infrastructure/Security/", "backend/Application/Interfaces/", "backend/WebApi/Program.cs"]
actualizado: 2026-12-03
---

# FIN-03 — Back: la seguridad en una sola carpeta

Épica: [[FIN]]

## Descripción

Devolución de los profesores (2026-12-01, a Juan y a Thiago): "hay muchas carpetas security por cada capa, se podría hacer una sola". Hoy están `WebApi/Security` (7 archivos) e `Infrastructure/Security`. Thiago confirmó (2026-12-02) juntarlo todo en `Infrastructure/Security`, que es donde la cátedra pone la autenticación (§8). Incluye [[BCK-09]] (el token en Infrastructure).

## Criterios de aceptación

- [x] ADR nuevo con la ubicación, en el mismo PR ([[0030-back-seguridad-en-infrastructure]]).
- [x] Token JWT, hash de contraseñas, usuario actual, políticas y la configuración del `JwtBearer` en `Infrastructure/Security`; `WebApi` solo lo registra.
- [x] Sin cambios de contrato: ruta `api/auth`, sección `Jwt` y 8 h ([[0025-back-que-se-toma-de-la-catedra]]).
- [x] `LayerDependencyTests`, `DependencyInjectionTests` y `AuthorizationTests` en verde; [[backend]] actualizado. [[BCK-09]] se cierra con esta tarea.
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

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

**Notas leídas:** [[FIN-03]], [[BCK-09]], [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[0025-back-que-se-toma-de-la-catedra]], [[backend]], [[catedra-backend]] §3 y §8, [[como-revisar]], [[testing-backend]], [[stack]], [[dotnet-oficial]], [[contrato-api]] y las del hook ([[README]], [[indice-decisiones]], [[preguntas-abiertas]]).

**Ya verificado**

- `dotnet build CinemAPI.slnx` y `dotnet format CinemAPI.slnx --verify-no-changes` en verde.
- `dotnet test CinemAPI.slnx`: 338 de 341 en verde contra SQL Server de Linux, entre ellos `LayerDependencyTests`, `DependencyInjectionTests` y `AuthorizationTests`. En la nube no hay LocalDB, así que la cadena de conexión del fixture se cambió solo para esa corrida y no se commiteó. Los otros 3 son `MigrationTests`, que tienen su propia cadena de LocalDB: no se pudieron correr acá, los corre el CI en Windows y no tocan nada de esta tarea.
- Contra la API real (`dotnet run`):
  - El login devuelve un token con los mismos claims (`sub`, `email`, `name`, `role`) y vence a las 8 h. Un login con la contraseña incorrecta da 401.
  - Sin token, o con un token alterado: 401.
  - Las políticas funcionan igual:
    - cliente en un endpoint de Staff: 403;
    - admin en Staff: 200;
    - cliente en `mine`: 200;
    - admin en uno de SuperAdmin: 403.
  - Al dar de baja a un usuario, su token deja de servir (401). Al reactivarlo puede volver a entrar.
  - El OpenAPI sigue mostrando el esquema Bearer en las 35 operaciones protegidas.
- **No verificado:** nada pendiente. El front no se tocó, y la ruta, la sección `Jwt` y la respuesta del login no cambiaron.

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/login` del front, con el back levantado | Entrar con un usuario Admin | Entra al panel como siempre |
| 2 | `/admin/ventas` con un usuario Client (escribiendo la URL) | Abrir la página | No deja entrar, igual que antes |

Mirar en el código:

- `Infrastructure/Security/`: todo lo de seguridad junto.
- `Infrastructure/DependencyInjection.cs`: llama a `AddSecurity`.
- `WebApi/Program.cs`: ya no registra nada de seguridad aparte.

## Notas

- `WebApi` ya no tiene carpeta `Security`. El esquema Bearer de OpenAPI (`BearerSecurityTransformer`) documenta la API, así que pasó a `WebApi/OpenApi`.
- `Infrastructure` referencia el framework de ASP.NET Core y el paquete `JwtBearer`, que antes estaba en `WebApi`. Se quitó `Microsoft.Extensions.Identity.Core`, porque ese framework ya trae `PasswordHasher<User>`. No hay paquetes nuevos.
- `AddInfrastructure()` llama a `AddSecurity()`, que registra el hash, el JWT, las políticas y el usuario actual. `DependencyInjectionTests` ya no usa fakes para `ICurrentUser` ni para `ITokenGenerator`: resuelve los de verdad.
- En los archivos movidos:
  - los comentarios pasaron al inglés ([[0026-back-comentarios-puntuales-en-ingles]]);
  - la inyección es con campos `private readonly _x` ([[0025-back-que-se-toma-de-la-catedra]], P-12; el resto queda para [[BCK-07]]).
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/19
