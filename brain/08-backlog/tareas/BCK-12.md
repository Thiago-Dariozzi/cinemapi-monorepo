---
id: BCK-12
titulo: "API externa con IHttpClientFactory y Polly"
epica: BCK
tipo: feature
estado: en revision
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

### Notas leídas

- `brain/08-backlog/tareas/BCK-12.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/04-arquitectura/contrato-api.md`
- `brain/05-catedra/catedra-backend.md` (§9, APIs externas y resiliencia)
- `brain/como-revisar.md`
- `brain/04-arquitectura/backend.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/dotnet-oficial.md`
- `brain/03-decisiones/0029-errores-con-resultados-y-problem.md` y `0030-back-seguridad-en-infrastructure.md` (para seguir el mismo patrón)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `dotnet build CinemAPI.slnx` sin warnings, `dotnet format CinemAPI.slnx --verify-no-changes` sin cambios y `dotnet test CinemAPI.slnx` con 366 de 366 en verde. En la sesión en la nube, los tests de integración corrieron contra un SQL Server local: se cambió la cadena de LocalDB solo para la corrida, sin commitear ese cambio.
- Tests nuevos:
  - `ExternalMovieServiceTests`: búsqueda, título corto (400), TMDB caído o token inválido (503) y película inexistente (404).
  - `TmdbHandlerTests`, con el registro real y un `HttpMessageHandler` falso: mapeo del JSON, título escapado, token como Bearer, 404 sin reintentar, reintentos ante 5xx y circuit breaker que deja de llamar a TMDB.
  - Casos de `GET /api/movie/external` y `/external/{id}` en `AuthorizationTests`: anónimo 401, cliente 403, staff 200, sin título 400 e inexistente 404.
- `npm run lint`, `npm run build` y `npm run test` del front en verde (97 tests). Los nuevos son `ExternalMovieSearch.test.jsx` y `NewMovie.test.jsx`.
- API local contra **TMDB real**:
  - `?title=matrix` devuelve 10 resultados en español, sin duración;
  - `/external/603` trae "Matrix" con 131 min, estreno 1999-03-31 y póster;
  - un id inexistente da 404;
  - con el token rechazado, la búsqueda da 503 con su mensaje.
- En el navegador (Playwright, como admin, en `/admin/peliculas`):
  - buscar "Matrix" lista los resultados con el año;
  - "Usar" precarga título, sinopsis, URL del póster, minutos y fecha, con el aviso "Datos cargados desde TMDB…";
  - al elegir un género y guardar, la película se crea con los datos de TMDB y el formulario queda vacío. La película de prueba se dio de baja después;
  - con TMDB fallando aparece el toast de error y el formulario sigue sirviendo para cargar a mano.
- No verificado:
  - los pósters en el navegador, porque `image.tmdb.org` está bloqueado desde la sesión;
  - la API con el token cargado con `dotnet user-secrets`. En la nube lo inyecta el proxy.

### Revisión rápida

Para probar:

1. Crear la cuenta de TMDB, cargar el token con `dotnet user-secrets set "Tmdb:Token" "<API Read Access Token>" --project WebApi` y levantar el back y el front.
2. Como admin, en Películas, buscar "Matrix" en el buscador de TMDB: aparece la lista con pósters y años.
3. Tocar "Usar" en una película: se completan título, sinopsis, póster, minutos y fecha. Elegir un género y guardar.

Para mirar:

- `backend/Infrastructure/ExternalServices/ExternalServicesServiceCollectionExtensions.cs` y `PollyResiliencePolicies.cs`: el cliente con nombre y las políticas, como §9 de la cátedra.
- `backend/Application/Services/ExternalMovieService.cs`: cómo las fallas de TMDB pasan a 404 o 503 sin excepciones propias.
- `frontend/src/components/Movies/NewMovie.jsx`: la precarga reinicia el formulario con `key`.

## Notas

- La atribución de TMDB va en texto con link debajo del buscador ("Este producto usa la API de TMDB, pero TMDB no lo avala ni lo certifica"). TMDB también pide su logo; no se agregó porque su sitio está bloqueado desde la sesión en la nube.
- Sin `Tmdb:Token`, la API arranca igual y la búsqueda responde 503 con "No se pudo consultar TMDB…": cargar a mano sigue funcionando.
- Los datos se piden a TMDB en `es-MX` (español latinoamericano).
- PR: [#28](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/28)
