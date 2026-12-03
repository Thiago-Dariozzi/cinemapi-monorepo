---
tipo: adr
id: "0031"
estado: aceptada
area: stack
fecha: 2026-12-03
reemplaza:
reemplazada_por:
actualizado: 2026-12-03
---

# ADR-0031 — API externa: TMDB con IHttpClientFactory y Polly

## Contexto

La cátedra enseña a consumir una API externa con `IHttpClientFactory` (clientes con nombre) y a hacerla resiliente con Polly: reintentos con backoff exponencial y circuit breaker ([[catedra-backend]] §9). CinemAPI no consumía ninguna API externa (P-17). Claude propuso TMDB (The Movie Database), y Thiago lo confirmó el 2026-12-03 ([[BCK-12]]).

En NuGet, el paquete que usa la cátedra (`Microsoft.Extensions.Http.Polly`) figura como deprecado y se recomienda `Microsoft.Extensions.Http.Resilience`. Thiago eligió el de la cátedra.

## Decisión

- La API externa es **TMDB** (API v3). Desde el alta de película, el staff busca por título y precarga título, sinopsis, duración, fecha de estreno y póster. El género y el precio se cargan a mano.
- Se sigue §9 de la cátedra:
  - **Domain** tiene la interfaz `IExternalMovieHandler` y el modelo `ExternalMovie`.
  - **Infrastructure/ExternalServices** tiene:
    - `TmdbHandler`, que crea el cliente con `IHttpClientFactory.CreateClient("tmdb")`;
    - `PollyResiliencePolicies` (`GetRetryPolicy`, `GetCircuitBreakerPolicy`) y `ApiClientConfiguration`;
    - el registro, en `AddExternalServices()`.
  - **Application** tiene `ExternalMovieService`, que traduce las fallas a `ServiceResult`.
- El paquete es `Microsoft.Extensions.Http.Polly` 10.0.13, el de la cátedra.
- La configuración va por proveedor, en la sección `Tmdb` de `appsettings.json`: `RetryCount`, `RetryAttemptInSeconds`, `HandledEventsAllowedBeforeBreaking` y `DurationOfBreakInSeconds`. El token va en user-secrets (`Tmdb:Token`), nunca en el repo.
- Sin token, la API arranca igual y la búsqueda responde 503. Cargar películas a mano sigue funcionando.
- No hay excepciones propias, siguiendo [[0029-errores-con-resultados-y-problem]]:
  - el handler deja salir la `HttpRequestException` de .NET y convierte en esa misma excepción el circuito abierto y el timeout;
  - el servicio responde 404 si TMDB no tiene la película y **503** ante cualquier otra falla.
- El front muestra la atribución que pide TMDB: "Este producto usa la API de TMDB, pero TMDB no lo avala ni lo certifica", con un link a themoviedb.org.

## Alternativas descartadas

- `Microsoft.Extensions.Http.Resilience`, el reemplazo recomendado: Thiago prefirió el mismo paquete y la misma forma que enseña la cátedra.
- OMDb u otra API de películas: piden una API key por query string y traen menos datos en español.
- Pedir el detalle de cada resultado dentro de la búsqueda, para tener la duración en la lista: serían N pedidos a TMDB por cada búsqueda. Por eso el detalle se pide solo al elegir una película.

## Consecuencias

- Hay dos endpoints de staff nuevos, `GET /api/movie/external?title=` y `GET /api/movie/external/{externalId}` ([[contrato-api]]).
- Cada persona que quiera usar la búsqueda tiene que crear su cuenta de TMDB y cargar su token con `dotnet user-secrets set "Tmdb:Token" "..."`. Para el deploy ([[BCK-13]]), el token va como secreto del App Service.
- Los tests nunca llaman a TMDB:
  - `TmdbHandlerTests` reemplaza el handler HTTP y prueba el mapeo, los reintentos y el circuit breaker;
  - `ApiFixture` usa `FakeExternalMovieHandler`.
