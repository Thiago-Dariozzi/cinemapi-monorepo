---
tipo: catedra
descripcion: Apuntes oficiales de la cátedra de backend (Proyecto de Laboratorio, UA 2026). Copia literal del CLAUDE.md armado con el material del campus (Notion, apuntes y repos de referencia). Fuente de verdad para el back.
fuente: CLAUDE.md de backend con el material oficial de la cátedra (subido el 2026-12-01)
actualizado: 2026-12-01
---

> **No editar el cuerpo de esta nota.** Es la copia literal de los apuntes de la cátedra de backend. Si el proyecto se aparta de algo, se registra en un ADR (ver [[indice-decisiones]]), no acá.
> La auditoría del back contra estos apuntes está en [[BCK-01]]. Lo que la cátedra no cubre se toma de [[dotnet-oficial]].

# CLAUDE.md — Proyecto de Laboratorio (Backend .NET) · Universidad Austral 2026

> Contexto para Claude Code. Este proyecto es el **backend** de la materia **Proyecto de Laboratorio**
> (Tecnicatura Universitaria en Programación, Universidad Austral – Sede Rosario).
> Está armado con el material oficial de la sección "Backend" del campus: la página de Notion
> de la cátedra, sus apuntes en Google Docs y los dos repositorios de referencia:
> - **Repo hecho en clase 2026:** `github.com/PabloPaezSheridan/pl2026_classapi` (.NET 10 + SQL Server + Azure)
> - **Repo de referencia de la cátedra:** `github.com/gabrielgolzman/austral-book-champions-api` (.NET 8, versión más completa: auth, tests y CI/CD)
>
> **Seguí estas convenciones al escribir código: así enseña y corrige la cátedra.**

---

## 1. Reglas generales para Claude Code

- Respondé y explicá en **español**. El código (clases, métodos, propiedades, endpoints) va en **inglés**.
- La API es una **ASP.NET Core Web API con controllers**, organizada con **Clean Architecture** y el **patrón Repository con Generics**.
- Respetá la **jerarquía de dependencias entre capas** (sección 3). Si un cambio te obliga a romperla, avisá antes de hacerlo.
- Toda lógica de negocio va en **servicios**. Los controllers quedan finitos.
- No agregues paquetes NuGet fuera del stack de la sección 2 sin preguntar.
- Explicá el *por qué* de cada cambio. La cátedra valora la separación de responsabilidades, el código testeable y la consistencia.

---

## 2. Stack

| Área | Herramienta |
|---|---|
| Framework | **.NET 10** (repo 2026; el de referencia está en .NET 8) · ASP.NET Core Web API |
| ORM | **Entity Framework Core** (code-first + migraciones) |
| Base de datos | **SQL Server** en local (`Microsoft.EntityFrameworkCore.SqlServer`) y **Azure SQL Database** en la nube. El repo de referencia usa SQLite. |
| Migraciones | `dotnet-ef` como **tool local** (`dotnet-tools.json` en la raíz → `dotnet tool restore`) |
| Documentación de la API | `Microsoft.AspNetCore.OpenApi` (`AddOpenApi` / `MapOpenApi`). El repo de referencia usa Swagger (Swashbuckle). |
| Auth | **JWT** (`Microsoft.AspNetCore.Authentication.JwtBearer`, `System.IdentityModel.Tokens.Jwt`) + **BCrypt** (`BCrypt.Net-Next`) para las contraseñas. Avanzado: **Federated Identity** con Azure Entra ID (`Microsoft.Identity.Web`). |
| APIs externas | **`IHttpClientFactory`** + **Polly** (`Polly`, `Microsoft.Extensions.Http.Polly`) |
| Tests | **xUnit**, **FluentAssertions**, **Moq**, `Microsoft.AspNetCore.Mvc.Testing`, `Microsoft.EntityFrameworkCore.InMemory`, `coverlet.collector` |
| CI/CD | **GitHub Actions** → **Azure App Service (Web App)**. El front va a Azure Static Web App. |
| Probar endpoints | archivo `.http`, Swagger/OpenAPI, Postman o Bruno |

---

## 3. Clean Architecture: capas y dependencias

Una **capa** es código agrupado por (1) una **responsabilidad común y exclusiva** y (2) una **jerarquía de comunicación**.

| Proyecto | Responsabilidad | Contiene | Referencia a |
|---|---|---|---|
| **Domain** | Estructura de datos | `Entities/`, `Interfaces/` (repositorios y servicios externos) | — (no depende de nada) |
| **Application** | Lógica de negocio / casos de uso | `Services/`, `Models/` (DTOs, `Requests/`, `Responses/`), `Interfaces/` | Domain |
| **Infrastructure** | Comunicación con terceros (DB incluida) | `DbContext`, `Repositories/`, `Migrations/`, `ExternalServices/`, `Services/` (auth), políticas de Polly | Application |
| **web** (Presentation) | Procesar inputs y outputs HTTP | `Controllers/`, `Program.cs` (DI y pipeline), `appsettings*.json`, `.http` | Application + Infrastructure |
| **UnitTests** / `*.Tests` | Tests | ver sección 9 | lo que testean |

- Presentation e Infrastructure conocen a Application, y Application conoce a Domain. Entre Presentation e Infrastructure hay una pseudo-conexión: web inyecta el `DbContext` y las implementaciones.
- **Las dependencias cíclicas están prohibidas.** Las capas menos dependientes (Domain) deben cambiar poco porque sus cambios son críticos. Las más dependientes cambian seguido y su impacto es menor.
- Las **interfaces de los repositorios y de los servicios externos van en Domain**; las **implementaciones, en Infrastructure**.
- Las interfaces de servicios de aplicación cuya implementación usa infraestructura (por ej., `ICustomAuthenticationService`) van en **Application/Interfaces** y se implementan en Infrastructure.

Estructura esperada:

```
<Solucion>.sln
dotnet-tools.json
Domain/
  Entities/            User.cs, Book.cs, Author.cs
  Interfaces/          IBaseRepository.cs, IUserRepository.cs, IBookRepository.cs, ITheOneAPIHandler.cs
Application/
  Services/            UserService.cs, BookService.cs
  Models/              BookDto.cs, Requests/LoginRequest.cs, Responses/AuthResponse.cs
  Interfaces/          ICustomAuthenticationService.cs
Infrastructure/
  BookChampionContext.cs
  Repositories/        BaseRepository.cs, UserRepository.cs
  ExternalServices/    TheOneAPIHandler.cs
  Services/            AuthenticationService.cs
  Migrations/
  PollyResiliencePolicies.cs, ApiClientConfiguration.cs
web/
  Controllers/         UserController.cs, BookController.cs
  Program.cs, appsettings.json, appsettings.Development.json, web.http
UnitTests/
  Application/  Mocks/
```

---

## 4. Estilo de código C#

- **File-scoped namespaces** (`namespace Application.Services;`), como en el repo 2026.
- `<Nullable>enable</Nullable>` e `<ImplicitUsings>enable</ImplicitUsings>` en todos los `.csproj`. Usá `?` en los tipos que admiten null y `required` en las propiedades obligatorias de entidades y DTOs.
- **Inyección por constructor** en campos `private readonly` con guion bajo: `_repo`, `_context`, `_userService`.
- PascalCase para clases, métodos y propiedades; camelCase para variables locales y parámetros; interfaces con prefijo `I`.
- **async/await de punta a punta** con `Task<T>` para todo lo que toca la DB o la red (`ToListAsync`, `FindAsync`, `SaveChangesAsync`). **Nunca `async void`.**
- En `Program.cs`, agrupá las inyecciones con `#region` (`#region DbContext Configuration`, `#region Injections` o `#region Repositories` / `#region Services`, `#region HttpClientFactories`).
- Lifetimes: repositorios y servicios con **`AddScoped`**; el `DbContext` con `AddDbContext`. Elegí el ciclo de vida con criterio (Scoped, Transient o Singleton) y explicalo.

---

## 5. Controllers (capa web)

```csharp
[Route("api/[controller]")]
[ApiController]
public class UserController : ControllerBase
{
    private readonly UserService _userService;

    public UserController(UserService userService)
    {
        _userService = userService;
    }

    [HttpGet]
    public IActionResult Get()
    {
        return Ok(_userService.GetAllUsers());
    }

    [HttpDelete("{email}")]
    public IActionResult Remove(string email)
    {
        _userService.Remove(email);
        return Ok();
    }
}
```

- Ruta base `api/[controller]` y atributos `[HttpGet]`, `[HttpPost]`, `[HttpPut]`, `[HttpDelete("{id:int}")]`.
- Los controllers **solo reciben, delegan al servicio y devuelven**: `Ok(...)`, `BadRequest(...)`, `NotFound()`, `StatusCode(401, ...)`. Usá `IActionResult` o `ActionResult<T>`.
- Recibí datos por **DTO en el body**, no con parámetros sueltos.
- Los endpoints protegidos llevan **`[Authorize]`**, en el endpoint o en todo el controller.
- Un endpoint `health` (`GET api/Book/health`) es útil para el deploy.

---

## 6. Servicios y DTOs (capa Application)

- Los servicios de aplicación son **clases concretas** (`UserService`, `BookService`) que reciben **interfaces** de repositorio por constructor y se registran con `builder.Services.AddScoped<BookService>();`.
- **Mapeo manual entidad ↔ DTO** dentro del servicio (`.Select(b => new BookDto { ... }).ToList()`). No devuelvas entidades de Domain directamente a la API.
- Los DTOs van en `Application/Models`: requests en `Models/Requests` (`LoginRequest`, `RegisterRequest`) y respuestas en `Models/Responses` (`AuthResponse { Success, Message, Token }`).
- Validá la entrada en el servicio (por ej., `string.IsNullOrEmpty`). La cátedra pide validar tanto en el cliente como en el servidor.

---

## 7. Repository con Generics y EF Core (Domain + Infrastructure)

```csharp
// Domain/Interfaces/IBaseRepository.cs
public interface IBaseRepository<T> where T : class
{
    Task<List<T>> GetAll();
    Task<T?> Get<TId>(TId id);
    void Add(T item);
    void Update(T item);
    void Delete(T item);
}

// Infrastructure/Repositories/BaseRepository.cs
public abstract class BaseRepository<T> : IBaseRepository<T> where T : class
{
    protected readonly BookChampionContext _context;

    public BaseRepository(BookChampionContext context)
    {
        _context = context;
    }

    public async Task<List<T>> GetAll() => await _context.Set<T>().ToListAsync();
    // Get<TId>, Add, Update, Delete con _context.Set<T>()
}

// Domain: public interface IUserRepository : IBaseRepository<User> { /* métodos específicos */ }
// Infrastructure:
public class UserRepository : BaseRepository<User>, IUserRepository
{
    public UserRepository(BookChampionContext context) : base(context) { }
}
```

- **`BaseRepository<T>` es abstracta**, recibe el contexto inyectado y trae todo el CRUD. Las subclases pasan el contexto al constructor padre (`: base(context)`).
- `Set<T>()` devuelve el `DbSet` de la entidad `T`. Para los ids genéricos se usa `Get<TId>(TId id)`.
- **Todo repositorio hereda de `BaseRepository<T>` y su interfaz hereda de `IBaseRepository<T>`**, aunque no tenga métodos propios (en ese caso queda vacío).
- Persistí los cambios con `SaveChangesAsync()`.
- `DbContext` en Infrastructure, con un `DbSet<T>` por entidad y configuración con **Fluent API** en `OnModelCreating` (`HasKey`, `IsRequired`, `HasMaxLength`, relaciones). Las relaciones se cargan con `.Include(...)`.
- Connection string en `appsettings.json` → `ConnectionStrings:LocalConnection` (local: `Server=.;Database=...;Integrated Security=true;TrustServerCertificate=true;`). En Azure se sobrescribe con la variable de entorno `ConnectionStrings__LocalConnection`.
- Comandos de migraciones:

```bash
dotnet tool restore
dotnet ef migrations add <Nombre> --project Infrastructure/Infrastructure.csproj --startup-project web/web.csproj
dotnet ef database update --project Infrastructure/Infrastructure.csproj --startup-project web/web.csproj
```

---

## 8. Autenticación con JWT

Flujo que enseña la cátedra:
1. El cliente hace `POST api/Authentication/login` con un DTO (email y password) en el body. Es POST porque acredita un acceso y porque GET no lleva body.
2. Se valida que el usuario exista y que la contraseña coincida (**`BCrypt.Net.BCrypt.Verify`**). En el registro, la contraseña se guarda con **`BCrypt.HashPassword`** y no se permite crear un email repetido.
3. Si las credenciales son válidas, se genera el JWT y se devuelve. Si no, la respuesta es **401**.
4. El cliente manda `Authorization: Bearer <token>` en cada request. La API valida la firma, el issuer, la audience y la expiración.

Implementación:
- El servicio de auth vive en Infrastructure (`AuthenticationService : ICustomAuthenticationService`), **nunca en el controller**.
- Las opciones van en `appsettings.json`, sección `"AuthenticationService"` con `SecretForKey` (al menos 32 bytes), `Issuer` y `Audience`. Se leen con `IOptions<AuthenticationsServiceOptions>`.
- Token: `SymmetricSecurityKey` + `SigningCredentials(..., SecurityAlgorithms.HmacSha256)`, claims **`sub`** (id del usuario) y **`role`**, `JwtSecurityToken(issuer, audience, claims, DateTime.UtcNow, DateTime.UtcNow.AddHours(1), credentials)`.
- En `Program.cs`, `AddAuthentication("Bearer").AddJwtBearer(...)` con `ValidateIssuer`, `ValidateAudience` y `ValidateIssuerSigningKey` en `true`. En el pipeline, **`app.UseAuthentication()` antes de `app.UseAuthorization()`**, ambos antes de `MapControllers()`.
- Los claims se leen en el endpoint desde `User.Claims` (por ej., `sub` o `role`).
- Si usás Swagger, agregá la security definition Bearer para tener el botón "Authorize".
- **Federated Identity (Entra ID):** el token lo emite Azure, no la API. Se registra la app en *App registrations* (redirect URI `/signin-oidc`) y se configura `Microsoft.Identity.Web` en `Program.cs` y `appsettings`. La API nunca ve la contraseña.

---

## 9. Conexión con APIs externas y resiliencia

- **No crees `new HttpClient()` en cada request** (agota sockets y deja el DNS desactualizado). Usá **`IHttpClientFactory`** con **named clients** registrados en `Program.cs`:

```csharp
#region HttpClientFactories
builder.Services.AddHttpClient("theOneApiHttpClient", client =>
{
    client.BaseAddress = new Uri("https://the-one-api.dev/v2/");
    client.DefaultRequestHeaders.Add("Authorization", $"Bearer {builder.Configuration["TheOneApi:Token"]}");
})
.AddPolicyHandler(PollyResiliencePolicies.GetRetryPolicy(theOneApiConfig))
.AddPolicyHandler(PollyResiliencePolicies.GetCircuitBreakerPolicy(theOneApiConfig));
#endregion
```

- En el servicio se inyecta `IHttpClientFactory` y se crea el cliente con `CreateClient("nombre")`.
- Siguiendo las capas: la interfaz del handler va en Domain (`ITheOneAPIHandler`), la implementación en `Infrastructure/ExternalServices` y el servicio que la usa en Application.
- **Polly:** en una **clase estática** de Infrastructure (`PollyResiliencePolicies`) van los métodos `GetRetryPolicy` y `GetCircuitBreakerPolicy`.
  - El retry usa *exponential backoff* sobre `HandleTransientHttpError()`.
  - El circuit breaker tiene tres estados: cerrado, abierto y semiabierto.
  - Los parámetros vienen de una clase de configuración (`ApiClientConfiguration`: `RetryCount`, `RetryAttemptInSeconds`, `HandledEventsAllowedBeforeBreaking`, `DurationOfBreakInSeconds`) y se configuran **por cada vendor**.
- En POST, PUT y DELETE, chequeá `!response.IsSuccessStatusCode`, leé el contenido del error y lanzá una excepción con ese mensaje.
- **Tokens y API keys de terceros van en configuración o secretos**, nunca hardcodeados en el código.
- También se ven en clase: middlewares y webhooks.

---

## 10. Testing

- Tipos: **unitarios** e **integración** (en el repo de referencia también **E2E**). Estructura **Arrange / Act / Assert**. La cátedra enseña **TDD**.
- Framework: **xUnit** (`[Fact]`, `[Theory]`), **FluentAssertions** (`result.Should()...`) y **Moq** si hace falta.
- Categorizá los tests con `[Trait("Category", "Unit" | "Integration" | "E2E")]`.
- Nombres de test con el formato `Metodo_Condicion_ResultadoEsperado` (por ej., `GetBooks_WhenNoBooks_ReturnsEmptyList`). Al objeto bajo prueba se lo llama **`_sut`**.
- **Unitarios (Application):** reemplazá los repositorios por **mocks o fakes en memoria** que implementen la interfaz (`UnitTests/Mocks/MockUserRepository.cs` o `Fakes/FakeBookRepository.cs` con un `Seed(...)`).
- **Integración (Infrastructure):** `DbContext` con `UseInMemoryDatabase(Guid.NewGuid().ToString())` a través de un `DbContextFactory`; la clase de test implementa `IDisposable`.
- **E2E (web):** `WebApplicationFactory<Program>` con entorno `"Testing"`, configuración en memoria y DB InMemory. Agregá `public partial class Program { }` al final de `Program.cs`.
- Coverage:

```bash
dotnet test --collect:"XPlat Code Coverage"
dotnet tool install --global dotnet-reportgenerator-globaltool
reportgenerator -reports:"**/TestResults/**/coverage.cobertura.xml" -targetdir:CoverageReport
```

---

## 11. CI/CD y deploy en Azure

- **Ambientes:** local → development → staging → UAT → production (y preview/ephemeral).
- **Branching:** la cátedra presenta GitFlow, GitHub Flow, GitLab Flow, trunk-based, feature, environment y release branching. Usá ramas de feature y PRs hacia `main` (o hacia la rama del ambiente).
- **Workflow de GitHub Actions** (`.github/workflows/*.yml`):
  - `on`: `push` a `main` y `workflow_dispatch`, con el input `environment` (`dev` / `prod`).
  - **Job build:** checkout → `actions/setup-dotnet` (`10.x`) → `dotnet build --configuration Release` → `dotnet publish -c Release` → `upload-artifact`.
  - **Job deploy** (`needs: build`, con `environment`):
    1. `download-artifact` y `azure/login` (managed identity, con `AZURE_CLIENT_ID`, `AZURE_TENANT_ID` y `AZURE_SUBSCRIPTION_ID` como **secrets**).
    2. `dotnet tool restore` y `dotnet restore`.
    3. Agregar la IP del runner al firewall de Azure SQL y despertar la DB (es *free tier*, así que suele estar en standby).
    4. `dotnet ef database update` con `ConnectionStrings__LocalConnection` desde un secret, y quitar la IP del firewall con `if: always()`.
    5. `azure/webapps-deploy`.
  - Los datos no sensibles van en `vars` (`AZURE_SQL_RESOURCE_GROUP`, `AZURE_SQL_SERVER_NAME`) y los sensibles en `secrets`, agrupados **por environment**.
- **Servicios de Azure:** App Service con su App Service Plan, Azure SQL Server y Database, Key Vault para los secretos, Static Web App para el front y Managed Identity.
- **CORS:** `builder.Services.AddCors()` + `app.UseCors(...)`. Permitir cualquier origen es **solo para desarrollo**; en producción, restringí a la URL del front.

---

## 12. Integración con el frontend (React)

- El front (Books Champion) consume `api/<Controller>` con `fetch`. Manda `Content-Type: application/json` y `Authorization: Bearer <token>`, y guarda el token en `localStorage`.
- Devolvé JSON con mensajes claros y los status codes correctos (400, 401, 404, 500): el front muestra esos mensajes en toasts.
- Las reglas de validación del registro tienen que coincidir con las del front: email válido, password de más de 7 caracteres con mayúscula y minúscula, username alfanumérico de máximo 13 caracteres.

---

## 13. Temario por clase (2026)

| Fecha | Tema |
|---|---|
| 09/03 | Clean Architecture: capas, responsabilidad, jerarquía de comunicación. Creación de la solución con un proyecto por capa. |
| 17/03 | Refuerzo de capas, qué va en Infrastructure, flujo Domain → App → Web. |
| 31/03 | Patrón Repository. |
| 07/04 | Generics: `BaseRepository` abstracto, contexto inyectado, CRUD heredado. |
| 21/04 | Conexión a terceros: middlewares y webhooks. |
| 05/05 | Resiliencia: circuit breaker (Polly). |
| 02/06 | Testing: unitarios e integración, AAA, TDD, coverage. |
| 11/08 en adelante | CI/CD, ambientes, deploy en Azure con GitHub Actions, Cloud Services. |

---

## 14. Qué NO copiar de los repos de ejemplo

Los repos de clase tienen atajos que no deberían ir a un trabajo entregado:
- Tokens de APIs externas hardcodeados en el código: van a `appsettings` o a secretos.
- `async void` en los servicios: usá `async Task`.
- Devolver `ex.StackTrace` en un 500.
- Llamar a un método async sin `await` (por ej., `Ok(service.GetBerry(1))`).
- `Add`, `Update` o `Delete` de un repositorio sin `SaveChangesAsync()`.
- `AllowAnyOrigin()` en producción.
- Un secreto de JWT real commiteado en `appsettings.json`.

---

## Referencias de la cátedra

- Notion Backend: https://capricious-mastodon-fee.notion.site/Backend-254cb2fa88f680359ba5d1390c3463b5
- Repo de clase 2026: https://github.com/PabloPaezSheridan/pl2026_classapi
- Repo de referencia: https://github.com/gabrielgolzman/austral-book-champions-api (la rama `Feat-external-api` tiene HttpClientFactory y Polly; la rama `feat-testing-structure` tiene los tests)
- Front deployado de referencia: https://github.com/PabloPaezSheridan/pl2026-BookChampionFront
- Ejemplo de Clean Architecture: https://github.com/MohanedZekry/WebAPI-CleanArchitecture
