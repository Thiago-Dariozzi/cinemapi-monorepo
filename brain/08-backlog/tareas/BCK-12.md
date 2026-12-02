---
id: BCK-12
titulo: "API externa con IHttpClientFactory y Polly"
epica: BCK
tipo: feature
estado: bloqueada
depende_de: [BCK-01]
orden: 57
archivos: ["backend/Infrastructure/ExternalServices/", "backend/WebApi/Program.cs"]
actualizado: 2026-12-01
---

# BCK-12 — API externa con IHttpClientFactory y Polly

Épica: [[BCK]]

## Descripción

La cátedra enseña a consumir APIs externas con `IHttpClientFactory` (clientes con nombre) y resiliencia con Polly (retry con backoff exponencial y circuit breaker, §9). CinemAPI no consume ninguna API externa.

**Propuesta (P-17): TMDB, The Movie Database.** En el alta de película, el staff busca por título y el back trae de TMDB la sinopsis, la duración, la fecha de estreno y el póster para precargar el formulario. Le sirve al cine (menos carga a mano) y ejercita todo §9: cliente con nombre, token del proveedor en secretos, reintentos y circuit breaker.

## Criterios de aceptación

- [ ] P-17 confirmada (TMDB u otra) y cuenta gratuita de TMDB creada, con su token en user-secrets (`Tmdb:Token`).
- [ ] Endpoint de búsqueda para el staff (por ejemplo `GET /api/movie/search-external?title=`), con sus casos en `AuthorizationTests`, y el buscador en el alta de película del front ([[contrato-api]]).
- [ ] Interfaz en Domain, implementación en `Infrastructure/ExternalServices`, reintentos y circuit breaker con su configuración por proveedor (§9). El paquete de la cátedra `Microsoft.Extensions.Http.Polly` figura **deprecado** en NuGet, que recomienda `Microsoft.Extensions.Http.Resilience` (también usa Polly): se pregunta cuál antes de instalar.
- [ ] Tokens del proveedor en user-secrets, nunca en el código.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Infrastructure/ExternalServices/`
- `backend/WebApi/Program.cs`

## Reglas

- [[catedra-backend]] §2, §9

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-17: falta que Thiago confirme TMDB.
- TMDB pide mostrar su atribución en la app; revisar los términos al crear la cuenta.
- PR:
