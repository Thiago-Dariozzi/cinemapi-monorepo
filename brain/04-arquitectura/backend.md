---
tipo: arquitectura
descripcion: Cómo está construido backend/ (.NET 10, Clean Architecture). Reglas vinculantes para cualquier cambio en la API.
actualizado: 2026-12-03
---

# Backend

> Origen: `backend/CLAUDE.md` de la entrega (copia en `_fuentes/backend-claude-md-original.md`). Los pasos de trabajo y la Definition of Done están en [[como-trabajar]], y el contrato con el front en [[contrato-api]].
> Todas las rutas de esta nota son relativas a `backend/`.
> Los apuntes de la cátedra de backend están en [[catedra-backend]] y lo que no cubren, en [[dotnet-oficial]]. Dónde el back se aparta de la cátedra y qué falta decidir: [[BCK-01]].

## Stack real del repo

| Tema | Valor |
|---|---|
| Runtime | .NET 10 (`net10.0`), C# con `Nullable` e `ImplicitUsings` activados |
| Solución | `CinemAPI.slnx` |
| Proyectos | `Domain`, `Application`, `Infrastructure`, `WebApi`, `CinemAPI.Tests` |
| Base de datos | SQL Server LocalDB vía EF Core 10 (`CinemAPIContext`), migraciones en `Infrastructure/Migrations`. `dotnet-ef` es herramienta local del repo (`.config/dotnet-tools.json`, misma versión que EF Core): `dotnet tool restore` y después `dotnet ef ... -p Infrastructure -s WebApi` desde `backend/` ([[BCK-02]]) |
| Datos de prueba | `Infrastructure/Data/DbSeeder.cs` con Bogus |
| API | Controllers (`[ApiController]`, `api/[controller]`), OpenAPI nativo (`AddOpenApi`) y `GET /api/health` con `MapHealthChecks`. `Program.cs` agrupado con `#region` (capas, OpenAPI, controllers y errores, CORS, health checks y pipeline), como la cátedra ([[BCK-03]]) |
| Casos de uso | Clases de servicio en `Application/Services` que implementan `I<Nombre>Service` (`Application/Interfaces`). NO usamos MediatR/CQRS |
| Persistencia | Repositorios: interfaces en `Domain/Interfaces` (`IBaseRepository<T>` con `GetAllAsync`/`GetByIdAsync`/`ExistsAsync`/`Add`), implementación en `Infrastructure/Repositories`. Guardar: `IUnitOfWork.SaveChangesAsync` (lo implementa `CinemAPIContext`), una vez por caso de uso. Si un caso de uso necesita más de un guardado (ej. `FeeService`: el índice único filtrado de `IsCurrent` exige desmarcar al vigente antes de marcar al nuevo, y EF no ordena los UPDATE por él), va dentro de `IUnitOfWork.ExecuteInTransactionAsync` (hace commit solo si el trabajo devuelve `true`). Si un índice único puede rechazar el guardado (dos pedidos simultáneos: email, género, cargo vigente, butaca), se usa `IUnitOfWork.TrySaveChangesAsync`, que devuelve `false` y el servicio responde 409 |
| Configuración EF | `Infrastructure/Configurations/<Entidad>Configuration.cs` (`IEntityTypeConfiguration<T>`), aplicadas con `ApplyConfigurationsFromAssembly` |
| Errores de negocio | El servicio devuelve `ServiceResult` / `ServiceResult<T>` (`Application/Services`) con el mensaje y el código: `NotFound` → 404, `Conflict` → 409, `InvalidReference` y `BadRequest` → 400, `Forbidden` → 403, `Unauthorized` → 401, `Unavailable` → 503 (falló TMDB). El controller responde `Ok` / `CreatedAtAction` / `NoContent` o `Problem(detail: result.Error, statusCode: result.Status)`, y el mensaje para el usuario va en `detail` ([[0029-errores-con-resultados-y-problem]]) |
| DTOs | `Application/DTOs/<Plural>/`: `Create<X>Request`, `Update<X>Request`, `<X>Response` (records, uno por archivo). Mapeo manual en `Application/Mappings/<X>Mappings.cs` (`ToResponse`, `ToEntity`, `ApplyTo`) |
| Soft delete | Todas las entidades implementan `IEntity` y usan `IsActive`; borrar = `IsActive = false`, y un `HasQueryFilter(e => e.IsActive)` lo oculta de todas las lecturas. `Movie.IsShowing` ("en cartelera") es otra cosa |
| API externa | TMDB con `IHttpClientFactory` (cliente con nombre `tmdb`) y Polly (reintentos con backoff exponencial y circuit breaker), en `Infrastructure/ExternalServices`. El token va en user-secrets (`Tmdb:Token`) y la configuración de resiliencia en la sección `Tmdb` de `appsettings.json` ([[0031-api-externa-tmdb-con-polly]]) |
| Frontend que consume la API | `frontend/` de este monorepo (React + Vite), CORS para `http://localhost:5173` |
| Deploy | Azure App Service + Azure SQL con `.github/workflows/deploy-backend.yml`, desde `main`. En Azure, cada valor de configuración sale de una variable de entorno (`ConnectionStrings__CinemaConnection`, `Jwt__Key`, `Cors__AllowedOrigins__0`…). Guía paso a paso en [[deploy]] |

## Decisiones tomadas (no cambiar sin pedido explícito)

Registradas como ADR: [[0005-backend-services-repositories-controllers]], [[0006-autenticacion-jwt-propio-y-roles]], [[0007-baja-logica-con-isactive]], [[0029-errores-con-resultados-y-problem]] (reemplaza a [[0008-errores-como-problemdetails]]), [[0025-back-que-se-toma-de-la-catedra]], [[0026-back-comentarios-puntuales-en-ingles]], [[0028-deploy-en-azure]] y [[0030-back-seguridad-en-infrastructure]].


- Se mantiene el estilo **Services + Repositories + Controllers**. No introducir MediatR, CQRS, AutoMapper, FluentValidation ni otras librerías "de arquitectura": se usan las herramientas que trae .NET (DataAnnotations, `ProblemDetails` y `Problem(...)`, mapeo manual).
- Autenticación: **JWT propio** (`Microsoft.AspNetCore.Authentication.JwtBearer`) + `PasswordHasher<User>` (viene en el framework de ASP.NET Core). Nada de ASP.NET Identity completo. Todo en `Infrastructure/Security` ([[0030-back-seguridad-en-infrastructure]]). Roles `SuperAdmin`, `Admin`, `Client` (`Domain/Entities/Roles.cs`).
- Los Ids son `Guid` generados en el servicio, nunca confiados del cliente.
- Soft delete con `IsActive` en todas las entidades.
- Identificadores (clases, métodos, variables, rutas) en **inglés**. Mensajes al usuario en **español**.
- Comentarios: solo los puntuales que explican un **porqué** que el código no muestra, y en **inglés** ([[0026-back-comentarios-puntuales-en-ingles]], [[BCK-14]]).
- Qué se toma de la cátedra de backend y qué no: [[0025-back-que-se-toma-de-la-catedra]]. Inyección por constructor explícito con campos `private readonly _x`, sin constructores primarios ([[BCK-07]]). La única excepción es `BaseRepository`, que guarda el contexto en la propiedad protegida `Context`: un campo protegido rompe el build por CA1051; toda la seguridad (token, hash, usuario actual, políticas y `JwtBearer`) está en `Infrastructure/Security` ([[0030-back-seguridad-en-infrastructure]]).

## Convenciones decididas en la auditoría (`_fuentes/backend-auditoria.md`)

- **Request DTOs:** las validaciones van en los **parámetros** del record (`[Required] string Name`), nunca con `[property: ...]`: MVC responde 500. Para Guid/fecha obligatorios usar `Guid?`/`DateTime?` + `[Required]`. Mensajes en español. Los requests nunca tienen `Id` ni `IsActive`; el de usuario en el PUT no tiene `Password`. Lo verifica `ContractTests`.
- **Controllers:** `[Route("api/[controller]")]`, rutas con `{id:guid}`, `ActionResult<T>` + `ProducesResponseType`, `CreatedAtAction` en POST (201), `NoContent` en PUT/DELETE. Las acciones **no** llevan sufijo `Async` (ASP.NET lo recorta y rompe `CreatedAtAction`); el resto de los métodos async sí.
- **Servicios:** reciben y devuelven DTOs; "no existe" → `ServiceResult.NotFound` (404); una referencia del body que no existe o está dada de baja → `ServiceResult.InvalidReference` (400). En la edición solo se validan las referencias que cambian.
- **Consultas:** lecturas con `AsNoTracking`, `GetByIdAsync` trackeado para modificar; `IgnoreQueryFilters()` solo a propósito y comentado (ej. el email único cuenta usuarios dados de baja; la ocupación de una sala incluye películas dadas de baja).
- **Tests:** `CinemAPI.Tests/` en carpetas espejo; fakes en memoria en `CinemAPI.Tests/Fakes` (sin librerías de mocking); integración contra **LocalDB** con una base temporal que aplica las migraciones (`SqlServerDatabaseFixture`). Nunca el proveedor InMemory.
- **Verificación de cambios en la API:** además de los tests, levantar la API contra una base LocalDB aparte y probar los endpoints tocados con `Origin: http://localhost:5173` (estado, content-type, CORS, cuerpo). Los tests unitarios no detectan configuración inválida, consultas no traducibles ni errores de model binding.
- **Build:** `TreatWarningsAsErrors` está activo, sin excepciones (incluye los avisos de paquetes vulnerables NU190x). `Infrastructure` referencia directamente `System.Security.Cryptography.Pkcs` para forzar la versión parcheada (#47).
- **Autorización:** políticas `Staff` (Admin + SuperAdmin), `SuperAdminOnly` y `ClientOnly` (`Infrastructure/Security/Policies.cs`). Cada controller lleva `[Authorize(Policy = ...)]` a nivel de clase y `[AllowAnonymous]` solo en las lecturas públicas del catálogo. Si el controller tiene endpoints que comparten clientes y staff (`PurchaseController`, `FeeController`), la clase lleva `[Authorize]` y **cada endpoint exclusivo lleva su política** (ej. `GET /api/purchase` → `Staff`, `POST /api/purchase/mine/{id}/cancel` → `ClientOnly`, el ABM de cargos → `SuperAdminOnly`); cuando la misma acción cambia según el rol, se separa en dos rutas con su política en vez de decidirlo con un `if` del rol. Las reglas que dependen del dato (un cliente solo ve lo suyo, un Admin no administra Admins) van en el **servicio**, con `ICurrentUser` (el id y el rol salen del token, nunca del body ni de la ruta) y `ServiceResult.Forbidden` → 403. Login fallido → `ServiceResult.Unauthorized` (401); otra regla de negocio → `ServiceResult.BadRequest` (400).
- **Secretos:** `Jwt:Key`, `SeedSuperAdmin:*` y `DemoUsers:Password` van en `dotnet user-secrets` (ver `README.md`); `AppSettingsTests` falla si aparecen en `appsettings*.json`. La API valida `Jwt` al arrancar.
- **Arranque:** `DataInitializer` crea el SuperAdmin inicial (todos los ambientes); `DbSeeder` (Bogus + usuarios demo) solo en Development.
- **Compras:** `PurchaseService` concentra las reglas (función activa y futura, película en cartelera, 1 a 10 butacas sin repetir y dentro de `Rows` × `SeatsPerRow`, butacas libres, cargo vigente guardado en la compra; el cliente cancela las suyas hasta 2 h antes con `CancelMineAsync`, el staff cualquiera y siempre con `CancelAnyAsync`). Con entradas vendidas, una función no se borra ni cambia de horario, sala o película; una sala con funciones próximas no se da de baja (409). La carrera por una butaca la decide el índice único filtrado `(ShowtimeId, SeatRow, SeatNumber)` de `Tickets` → `IUnitOfWork.TrySaveChangesAsync` devuelve `false` y el servicio responde 409. La hora sale de `TimeProvider` (hora local del cine, igual que `Showtime.StartTime`): nunca `DateTime.Now` en servicios; los tests usan `FixedTimeProvider`.
- **Tests de autorización:** `CinemAPI.Tests/WebApi/AuthorizationTests.cs` levanta la API con `WebApplicationFactory` (ambiente `Testing`, base LocalDB propia). Todo endpoint nuevo suma sus casos 401/403/permitido ahí.
- **Inyección de dependencias:** cada capa registra lo suyo: `Application/DependencyInjection.cs` (`AddApplication()`, servicios; el proyecto solo referencia `Microsoft.Extensions.DependencyInjection.Abstractions`) e `Infrastructure/DependencyInjection.cs` (`AddInfrastructure()`: contexto, repositorios, la seguridad con `AddSecurity()` de `Infrastructure/Security` (hash, JWT, políticas y usuario actual) y las APIs externas con `AddExternalServices()` de `Infrastructure/ExternalServices`). `Program.cs` solo llama a los dos. `DependencyInjectionTests` valida que todo el grafo se resuelva.

## Regla de dependencias (innegociable)

```
WebApi ─────────► Application ──► Domain
Infrastructure ─► Application ──► Domain
```

- `Domain`: entidades e interfaces de repositorio. No referencia a ningún otro proyecto ni a EF Core/ASP.NET.
- `Application`: servicios (casos de uso), DTOs, interfaces de servicio, mapeos. Solo referencia a `Domain`.
- `Infrastructure`: `CinemAPIContext`, configuración EF, repositorios, migraciones, seeder, `Security/` (JWT, hash de contraseñas, usuario actual y políticas) y `ExternalServices/` (TMDB: cliente con nombre, `TmdbHandler` y políticas de Polly, [[0031-api-externa-tmdb-con-polly]]).
- `WebApi`: controllers delgados + composition root (`Program.cs`) + `OpenApi/` (esquema Bearer de la documentación). Cero lógica de negocio.

## Contrato con el frontend

Cualquier cambio en rutas, verbos, nombres de campos JSON, códigos de estado o forma de los errores es un **cambio de contrato**:
- Preguntar antes de hacerlo.
- Actualizar en el mismo PR `frontend/src/api/*.js` (y `mobile/` si consume ese endpoint) y la nota [[contrato-api]].

## Corrección de violaciones (regla del boy scout)

- Si en el código que estás tocando (o en el mismo archivo) hay una violación de estas reglas, **corregila en el mismo cambio** y mencionala en el reporte.
- Si está fuera del alcance del pedido, no la toques: anotala al final como **"Hallazgos fuera de alcance"** (archivo:línea · regla · corrección sugerida).
- Nunca cambiar comportamiento observable sin avisar. Cambios de contrato o de esquema de DB → preguntar primero.
- Para revisar y corregir todo el back: `/auditar-backend`.

## Reglas de oro

- Controllers: reciben **Request DTOs** y devuelven **Response DTOs**. Nunca `[FromBody] Entidad` ni devolver entidades.
- Nada de excepciones propias ni de `try/catch` para errores de negocio: el servicio devuelve un `ServiceResult` y el controller responde con `Ok(...)` o `Problem(...)` ([[0029-errores-con-resultados-y-problem]]). Un error de programación sigue siendo una excepción de .NET y termina en un 500 genérico.
- Toda operación de I/O es `async` y propaga `CancellationToken` desde el controller hasta EF. Nunca `.Result`, `.Wait()` ni `async void`.
- Lecturas con `AsNoTracking()`; filtros de fecha por rango (nunca `columna.Date == x`); nada de N+1.
- Nada de `ChangeTracker.Clear()` como parche: el servicio trae la entidad trackeada, la modifica y guarda.
- Nada de métodos `new` que ocultan los de `BaseRepository`: usar filtros globales (`HasQueryFilter`) o `virtual`/`override`.
- Configuración (cadena de conexión, orígenes CORS) en `appsettings`, no hardcodeada. Secretos fuera del repo (`dotnet user-secrets`).
- Registro de dependencias en `AddApplication()` / `AddInfrastructure()`, no todo en `Program.cs`.
- Todo cambio de comportamiento lleva test; todo bug corregido lleva un test que lo reproduce.
- No agregar paquetes NuGet sin decir por qué y sin preguntar.
- Git: según [[como-trabajar]] (rama por tarea desde `dev`, Conventional Commits con el ID de la tarea, sin coautoría de LLMs).
