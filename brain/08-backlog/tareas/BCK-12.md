---
id: BCK-12
titulo: "API externa con IHttpClientFactory y Polly"
epica: BCK
tipo: feature
estado: en curso
depende_de: [BCK-01]
orden: 57
archivos: ["backend/Infrastructure/ExternalServices/", "backend/Application/Services/ExternalMovieService.cs", "backend/WebApi/Controllers/MovieController.cs", "frontend/src/components/Movies/"]
actualizado: 2026-12-03
---

# BCK-12 — API externa con IHttpClientFactory y Polly

Épica: [[BCK]]

## Descripción

La cátedra enseña a consumir APIs externas con `IHttpClientFactory` (clientes con nombre) y resiliencia con Polly (retry con backoff exponencial y circuit breaker, §9). CinemAPI no consume ninguna API externa.

**Propuesta (P-17): TMDB, The Movie Database.** En el alta de película, el staff busca por título y el back trae de TMDB la sinopsis, la duración, la fecha de estreno y el póster para precargar el formulario. Le sirve al cine (menos carga a mano) y ejercita todo §9: cliente con nombre, token del proveedor en secretos, reintentos y circuit breaker.

## Criterios de aceptación

- [x] P-17 confirmada (TMDB u otra) y cuenta gratuita de TMDB creada, con su token en user-secrets (`Tmdb:Token`). TMDB, confirmada por Thiago el 2026-12-03 ([[0031-api-externa-tmdb-con-polly]]).
- [x] Endpoint de búsqueda para el staff (por ejemplo `GET /api/movie/search-external?title=`), con sus casos en `AuthorizationTests`, y el buscador en el alta de película del front ([[contrato-api]]). Quedó `GET /api/movie/external?title=` más `GET /api/movie/external/{externalId}`: la búsqueda de TMDB no trae la duración, así que el detalle se pide al elegir.
- [x] Interfaz en Domain, implementación en `Infrastructure/ExternalServices`, reintentos y circuit breaker con su configuración por proveedor (§9). El paquete de la cátedra `Microsoft.Extensions.Http.Polly` figura **deprecado** en NuGet, que recomienda `Microsoft.Extensions.Http.Resilience` (también usa Polly): se pregunta cuál antes de instalar. Thiago eligió el de la cátedra (10.0.13).
- [x] Tokens del proveedor en user-secrets, nunca en el código.
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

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

- La atribución de TMDB va en texto con link debajo del buscador ("Este producto usa la API de TMDB, pero TMDB no lo avala ni lo certifica"). TMDB también pide su logo; no se agregó porque su sitio está bloqueado desde la sesión en la nube.
- Sin `Tmdb:Token`, la API arranca igual y la búsqueda responde 503 con "No se pudo consultar TMDB…": cargar a mano sigue funcionando.
- Los datos se piden a TMDB en `es-MX` (español latinoamericano).
- PR:
