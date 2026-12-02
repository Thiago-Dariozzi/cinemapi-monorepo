---
tipo: catedra
descripcion: Reglas de la documentación oficial de .NET (learn.microsoft.com) para lo que la cátedra de backend no cubre o deja abierto. Cada regla con su link.
actualizado: 2026-12-02
---

# .NET oficial (lo que la cátedra de backend no cubre)

Prioridad: [[catedra-backend]] **gana** sobre esta nota, salvo lo que diga un ADR aceptado ([[indice-decisiones]]). Acá va lo que la cátedra no dice o lo que hace falta para aplicarla bien. Toda regla lleva el link a la página de learn.microsoft.com de la que sale (páginas abiertas y leídas el 2026-12-01). Una regla sin fuente no se agrega. Es el equivalente de [[react-oficial]] para el back.

## ASP.NET Core

| Tema | Regla | Fuente |
|---|---|---|
| Errores de la API | Las respuestas de error usan ProblemDetails: `AddProblemDetails()` registra el servicio por defecto, `UseExceptionHandler` responde el 500 inesperado y `UseStatusCodePages` las respuestas sin cuerpo. Desde el controller, `Problem(detail, statusCode)` arma un ProblemDetails con el mensaje ([[0029-errores-con-resultados-y-problem]]) | https://learn.microsoft.com/en-us/aspnet/core/web-api/handle-errors · https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling |
| Async | No bloquear con `Task.Wait` ni `Task<TResult>.Result`. "Usar `async void` es SIEMPRE una mala práctica en ASP.NET Core" | https://learn.microsoft.com/en-us/aspnet/core/fundamentals/best-practices |
| Inyección de dependencias | `AddScoped` registra el servicio con el ciclo de vida de una request (cátedra §4: repositorios y servicios con `AddScoped`) | https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection |
| Configuración | El patrón Options usa clases para dar acceso tipado a grupos de configuración (`IOptions<T>`), como pide la cátedra §8 para las opciones del JWT | https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options |
| Secretos en desarrollo | Secret Manager (`dotnet user-secrets`) guarda datos sensibles durante el desarrollo, fuera del repo. No encripta: no es un almacén seguro, así que en la nube van a un servicio de secretos (cátedra §11: Key Vault) | https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets |
| JWT | La autenticación con `JwtBearer` valida el token de cada request (firma, issuer, audience, vencimiento) | https://learn.microsoft.com/en-us/aspnet/core/security/authentication/configure-jwt-bearer-authentication |
| Hash de contraseñas | ASP.NET Core documenta el hash con PBKDF2 (`KeyDerivation.Pbkdf2`, RFC 2898). Es el algoritmo de `PasswordHasher<T>`, que usa el proyecto ([[0006-autenticacion-jwt-propio-y-roles]]). La cátedra §8 enseña BCrypt; se mantiene PBKDF2 ([[0025-back-que-se-toma-de-la-catedra]], P-10) | https://learn.microsoft.com/en-us/aspnet/core/security/data-protection/consumer-apis/password-hashing |
| CORS | `AllowAnyOrigin` es inseguro porque cualquier sitio puede hacer pedidos cross-origin a la app (coincide con la cátedra §11 y §14) | https://learn.microsoft.com/en-us/aspnet/core/security/cors |
| Health checks | Un endpoint de salud se crea con `MapHealthChecks` (la cátedra §5 pide un `health` para el deploy) | https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks |

## C# y herramientas

| Tema | Regla | Fuente |
|---|---|---|
| Namespaces | Declaraciones de namespace con alcance de archivo (`namespace Application.Services;`), como la cátedra §4 | https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/coding-conventions |
| Constructores primarios | Un uso común de los constructores primarios es declarar los parámetros de la inyección de dependencias; sus parámetros están en alcance en toda la clase. La cátedra §4 enseña campos `private readonly _x`, y se adopta eso ([[0025-back-que-se-toma-de-la-catedra]], P-12) | https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/tutorials/primary-constructors |
| Herramientas locales | Las herramientas del proyecto se listan en un manifiesto `.config/dotnet-tools.json` y se instalan todas con `dotnet tool restore` (cátedra §2 y §7 para `dotnet-ef`) | https://learn.microsoft.com/en-us/dotnet/core/tools/local-tools-how-to-use |
| Hora actual | `TimeProvider` abstrae la hora (`TimeProvider.System`); el proyecto la inyecta y los tests usan un reloj fijo | https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview |

## EF Core

| Tema | Regla | Fuente |
|---|---|---|
| Migraciones | Se crean con `dotnet ef migrations add <Nombre>` y se aplican con `dotnet ef database update` (cátedra §7) | https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/ |
| Lecturas | Las consultas sin tracking (`AsNoTracking`) sirven cuando el resultado se usa solo para leer | https://learn.microsoft.com/en-us/ef/core/querying/tracking |
| Tests con base de datos | Usar el proveedor InMemory de EF Core como reemplazo de la base está "fuertemente desaconsejado": soporta menos consultas y no se comporta como la base real. La cátedra §10 lo usa en integración y E2E; el proyecto sigue con LocalDB ([[0025-back-que-se-toma-de-la-catedra]], P-15) | https://learn.microsoft.com/en-us/ef/core/testing/choosing-a-testing-strategy |

## Tests

| Tema | Regla | Fuente |
|---|---|---|
| Nombres | El nombre de un test tiene tres partes: el método que se prueba, el escenario y el resultado esperado (`Add_SingleNumber_ReturnsSameNumber`), como la cátedra §10 | https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices |
| Estructura | Arrange / Act / Assert, y la diferencia entre fake, mock y stub | https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices |
| Integración de la API | `WebApplicationFactory` levanta la app con `TestServer` para probarla de punta a punta (cátedra §10, E2E) | https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests |
