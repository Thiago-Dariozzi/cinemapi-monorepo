---
tipo: guia
descripcion: Guion de la demo y preguntas probables de la defensa individual, con la respuesta corta y el archivo donde se ve cada cosa. Verificado contra el código de dev del 2026-12-09.
actualizado: 2026-12-09
---

# Guía de defensa

Defensa de Thiago: **2026-12-14** ([[FIN]]). La consigna ([[consigna-entrega-final]]) pide una demo al cliente (grupal) y preguntas individuales sobre cualquier parte de la solución. En la defensa del 2026-12-01 los profesores marcaron sobre todo el **código de más** ([[devolucion-profesores-2026-12-01]]). Por eso, cada respuesta de abajo dice qué trae el framework y qué escribimos nosotros.

Todas las rutas de archivo se verificaron en `dev` el 2026-12-09. Si el código cambia antes de la defensa, se corrige esta nota.

> **Regla para responder:** primero la idea en una oración, después el archivo abierto. No hace falta saber todo de memoria: hace falta saber **dónde está** y **por qué está así**.

## Antes de la defensa (el día anterior)

1. **Despertar la API publicada.** Azure SQL (oferta gratuita) se pausa sola y el App Service F1 se duerme. El primer pedido puede tardar cerca de un minuto. Abrir `<API>/api/health` hasta que diga `Healthy`, y después la web. Las URLs están en [[deploy]].
2. **Cargar datos en producción.** En Azure no hay datos de demo: `DbSeeder` corre solo en Development (`Infrastructure/Data/DataInitializer.cs`), y lo único que se crea es el SuperAdmin (`EnsureSuperAdminAsync`). Con el SuperAdmin, cargar en la web publicada:
   - 2 o 3 géneros;
   - 2 salas;
   - 3 películas (una importada de TMDB);
   - un cargo vigente;
   - funciones para el día de la defensa, **a más de 3 horas de la hora de la demo** (ver el punto 3);
   - un Admin y un Client.

   Después, una compra con el Client para que los reportes no salgan vacíos.
3. **Verificar la hora del servidor** (`TZ` ya está configurado desde el 2026-12-09; esto es para confirmarlo). Las reglas "la función ya empezó" y "cancelar hasta 2 h antes" comparan contra la hora local del servidor (`Application/Services/CinemaClock.cs`). Un App Service Linux corre en UTC si no se configura otra cosa, y desde la sesión de Claude no se puede ver la configuración de Azure. Probar comprar una entrada para una función que empiece en 1 hora:
   - si la API dice "La función ya empezó", falta el app setting `TZ=America/Argentina/Buenos_Aires` en `cinemapi-api` (Configuración → Variables de entorno, y reiniciar);
   - si la compra sale bien, no hay nada que hacer.
4. **Mobile.** `mobile/.env.local` con `EXPO_PUBLIC_API_URL=<API>/api`, `npx expo login` (la misma cuenta de Expo que en Expo Go), `npx expo start` y entrar con el Client en Expo Go ([[mobile]]). Probado el 2026-12-09. Llevar el celular cargado y probarlo en la misma red que se va a usar en la defensa.
5. **Local, por si falla internet.** SQL Server local levantado, `dotnet run --project WebApi` (con datos de demo) y `npm run dev` en `frontend/`. Es el plan B.
6. Tener abiertos en el editor los archivos de la sección "Preguntas" que más cuestan.

## Guion de la demo (unos 10 minutos)

| # | Qué se muestra | Con qué usuario | Qué decir |
|---|---|---|---|
| 1 | La web publicada en Azure (`/cartelera`), sin iniciar sesión | Ninguno | La cartelera es pública: cualquiera ve las películas y sus funciones. El front está en una Static Web App y la API en un App Service, las dos publicadas desde GitHub Actions |
| 2 | Registro de un cliente nuevo (`/registro`) | Ninguno | La contraseña segura se valida en el back (la fuente de verdad) y el front muestra el error en el campo ([[0020-contrasena-segura-en-back-y-front]]) |
| 3 | Login como SuperAdmin → `/admin` | SuperAdmin | Según el rol, el login lleva a una pantalla distinta (`homePathFor` en `frontend/src/auth/roles.js`) |
| 4 | ABM de géneros y salas: alta, edición, baja con confirmación | SuperAdmin | Toast en cada acción y `ConfirmModal` antes de borrar ([[0015-front-notificaciones-toastify-y-confirm-modal]]). La baja es lógica ([[0007-baja-logica-con-isactive]]) |
| 5 | Película importada de TMDB | SuperAdmin | API externa con `IHttpClientFactory` y Polly (reintentos y circuit breaker) ([[0031-api-externa-tmdb-con-polly]]) |
| 6 | Función nueva y un intento de función superpuesta en la misma sala | SuperAdmin | La API responde 409 y el mensaje sale tal cual en el toast |
| 7 | Cargo vigente (solo SuperAdmin) | SuperAdmin | Un solo cargo vigente a la vez: lo asegura un índice único filtrado más una transacción |
| 8 | Compra: cartelera → función → mapa de butacas → confirmar | Client | El precio y el cargo quedan guardados en la compra: si mañana cambia el precio, la compra vendida no cambia |
| 9 | "Mis entradas" y cancelar una compra | Client | El cliente cancela hasta 2 h antes. El staff cancela con otra ruta |
| 10 | Ventas y reportes (ventas por película, ocupación) | Admin | Los reportes se calculan en SQL, no en memoria |
| 11 | La app en el celular: login, cartelera, mis entradas | Client | Es el caso de uso más simple que pide la consigna, contra la misma API publicada |

Si algo falla en vivo: decir qué pasó, mostrar el mensaje de error (sale de la API) y pasar al plan B local. No improvisar arreglos.

## Preguntas probables

### Arquitectura del back (capas)

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Qué capas tiene y quién depende de quién? | Domain (entidades e interfaces de repositorios), Application (servicios, DTOs, interfaces), Infrastructure (EF Core, repositorios, seguridad, TMDB) y WebApi (controllers, `Program.cs`). Domain no depende de nadie; Application solo de Domain; Infrastructure implementa las interfaces | `backend/CinemAPI.Tests/Architecture/LayerDependencyTests.cs` lo verifica en cada build |
| ¿Cómo se evita que un controller use el DbContext? | Un test recorre los constructores de los controllers y falla si alguno pide un repositorio, el DbContext o un servicio concreto en vez de su interfaz | `LayerDependencyTests.ControllerConstructors_Parameters_ExcludeRepositoriesAndDbContext` y `Controllers_DependOnServiceInterfaces_NotConcreteServices` |
| ¿Dónde se registran las dependencias? | Cada capa tiene su extensión: `AddApplication` registra los servicios (Scoped) y `AddInfrastructure` el DbContext, los repositorios, la seguridad y TMDB. `Program.cs` solo las llama | `Application/DependencyInjection.cs`, `Infrastructure/DependencyInjection.cs`, `WebApi/Program.cs` |
| ¿Por qué Scoped? | El DbContext es Scoped (uno por request) y los servicios y repositorios que lo usan también. `TimeProvider` y el generador de tokens son Singleton porque no guardan estado del request | Mismos archivos |
| ¿Por qué interfaces para los servicios? | La cátedra las pide cuando la implementación usa infraestructura, y los tests usan fakes | [[0025-back-que-se-toma-de-la-catedra]] (P-11), `CinemAPI.Tests/Fakes/` |
| ¿Qué es el Unit of Work? | El `CinemAPIContext` implementa `IUnitOfWork`: los repositorios agregan o cambian y el servicio decide cuándo se guarda (`SaveChangesAsync`, `TrySaveChangesAsync`, `ExecuteInTransactionAsync`) | `Application/Interfaces/IUnitOfWork.cs`, `Infrastructure/CinemAPIContext.cs` |
| ¿Qué tiene el repositorio base? | `GetAllAsync`, `GetByIdAsync`, `ExistsAsync`, `Add`. La baja lógica la resuelve el filtro global, no el repositorio | `Infrastructure/Repositories/BaseRepository.cs` |
| ¿Por qué un DTO y no la entidad? | Para no exponer `PasswordHash`, `IsActive` ni el `Id` en lo que se recibe. Hay tests que lo verifican | `CinemAPI.Tests/Architecture/ContractTests.cs`, `Application/DTOs/`, `Application/Mappings/` |

### Errores y validación (lo que marcaron los profesores)

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Cómo devuelve un error la API? | El servicio no lanza excepciones por reglas de negocio: devuelve un `ServiceResult` con el mensaje y el código. El controller responde `Ok(...)` o `Problem(detail, statusCode)`, que ya trae ASP.NET Core. No hay manejador de errores propio | `Application/Services/ServiceResult.cs`, `WebApi/Controllers/PurchaseController.cs`, [[0029-errores-con-resultados-y-problem]] |
| ¿Qué es ProblemDetails? | El formato estándar de error de HTTP (RFC 9457): `title`, `status`, `detail`. `AddProblemDetails()` hace que también los 500, 401 y 403 salgan así; solo personalizamos el título en español | `WebApi/Program.cs` (`AddProblemDetails`, `UseExceptionHandler`, `UseStatusCodePages`) |
| ¿Y una excepción no prevista? | La captura `UseExceptionHandler` de ASP.NET Core y responde 500 en ProblemDetails, sin mostrar el detalle interno | `WebApi/Program.cs` |
| ¿Dónde se validan los datos de entrada? | Con atributos (`[Required]`, `[StringLength]`, `[Range]`) en los DTO de request. `[ApiController]` responde 400 solo, antes de entrar a la acción. Las reglas que necesitan la base (duplicados, superposición) están en el servicio | `Application/DTOs/Genres/CreateGenreRequest.cs`, `ContractTests.Requests_PutValidationOnConstructorParameters_NotProperties` |
| ¿El front valida lo mismo? | No se duplica. El front solo valida lo que mejora la experiencia antes de enviar (campo vacío, formato de email, contraseña segura) y muestra el `detail` o los `errors` que devuelve la API | `frontend/src/helpers/validations.js`, `frontend/src/api/apiError.js` |
| ¿Qué códigos usan? | 200, 201 con `CreatedAtAction`, 204 en PUT y DELETE, 400 (datos inválidos o referencia a algo que no existe), 401, 403, 404, 409 (conflicto de negocio), 503 (TMDB caído) | `ServiceResult.cs`, [[contrato-api]] |

### JWT, roles y seguridad

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Dónde está la seguridad? | Toda en una carpeta: `Infrastructure/Security` (token, hash, usuario actual, políticas, configuración de JwtBearer). Antes había una carpeta por capa y lo marcaron | [[0030-back-seguridad-en-infrastructure]] |
| ¿Qué lleva el token? | `sub` (id), `email`, `name` y `role`, firmado con HMAC-SHA256. Vence a las 8 h (`Jwt:ExpirationHours`) | `Infrastructure/Security/JwtTokenGenerator.cs`, `WebApi/appsettings.json` |
| ¿Cómo se valida? | Con el JwtBearer de ASP.NET Core: issuer, audience, firma y vencimiento. La clave sale de user-secrets en local y de Key Vault en Azure, y si es corta la API no arranca (`ValidateOnStart`) | `Infrastructure/Security/SecurityServiceCollectionExtensions.cs` |
| Si dan de baja a un usuario, ¿su token sigue sirviendo? | No: en cada request, `OnTokenValidated` busca el rol actual del usuario. Si fue dado de baja o le cambiaron el rol, la API responde 401 y el front cierra la sesión | `SecurityServiceCollectionExtensions.RejectOutdatedTokenAsync`; tests `AuthorizationTests.Token_OfADeletedUser_IsRejected` y `Token_AfterARoleChange_IsRejected` |
| ¿Cómo se autoriza por rol? | Tres políticas: `Staff` (Admin y SuperAdmin), `SuperAdminOnly` y `ClientOnly`, usadas con `[Authorize(Policy = ...)]`. Lo que depende del dato (por ejemplo, que la compra sea del cliente que la cancela) se chequea en el servicio y devuelve 403 | `Infrastructure/Security/Policies.cs`, `PurchaseController.cs`, `AuthorizationTests` (tabla de casos) |
| ¿Cómo se guardan las contraseñas? | Con `PasswordHasher<User>` de ASP.NET Core Identity: PBKDF2 con sal aleatoria. No se trae el resto de Identity | `Infrastructure/Security/PasswordHasherAdapter.cs`, [[0025-back-que-se-toma-de-la-catedra]] (P-10) |
| ¿Puede salir la contraseña en una respuesta? | No: los DTO de respuesta no la tienen, y hay un test de contrato y otro contra la API | `ContractTests.ResponseTypes_OfApplication_NeverExposePassword`, `AuthorizationTests.UserResponses_AsSuperAdmin_NeverIncludeThePasswordOrItsHash` |
| ¿Quién crea el primer SuperAdmin? | La API al arrancar, si no hay ninguno, con los datos de configuración (`SeedSuperAdmin:*`, en Key Vault en producción) | `Infrastructure/Data/DataInitializer.cs` |
| ¿Por qué el front esconde botones si la API ya autoriza? | Esconder es solo experiencia de usuario; quien autoriza es la API. Si alguien entra a una ruta a mano, la API responde 403 igual | `frontend/src/components/auth/protected/Protected.jsx` |

### Reglas de negocio difíciles

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Qué pasa si dos personas compran la misma butaca al mismo tiempo? | El servicio chequea que estén libres, pero entre el chequeo y el guardado otra compra puede ganar. La última defensa es un **índice único filtrado** (función + fila + número, solo entradas no canceladas y activas): la segunda compra choca, SQL Server devuelve el error 2601 y la API responde 409. El front recarga el mapa | `Infrastructure/Configurations/TicketConfiguration.cs`, `CinemAPIContext.TrySaveChangesAsync`, `PurchaseService` (alrededor de "se acaba de vender"), `frontend/src/components/purchases/purchaseView/PurchaseView.jsx`; test `PurchaseApiTests.Create_WithConcurrentBuyersOfTheSameSeat_OnlyOneSucceeds` |
| ¿Por qué la compra guarda subtotal, cargo y total? | Lo vendido no cambia si después se modifica el precio de la función o el cargo vigente | `PurchaseService.BuildPurchaseAsync`, [[reglas-de-compra]] |
| ¿Cómo se asegura un solo cargo vigente? | Índice único filtrado `IsCurrent = 1 AND IsActive = 1`. Al marcar uno nuevo, primero se desmarca y guarda el anterior y después el nuevo, dentro de una transacción: si algo falla, se deshace todo | `Infrastructure/Configurations/FeeConfiguration.cs`, `Application/Services/FeeService.cs` (`SaveAsync`) |
| ¿Cómo es la baja lógica? | Todas las entidades tienen `IsActive` y un filtro global (`HasQueryFilter`). Para ver las dadas de baja (reactivar, reportes) se usa `IgnoreQueryFilters()` | `Infrastructure/Configurations/*`, `ReportRepository.cs`, [[0007-baja-logica-con-isactive]] |
| ¿Cuándo se puede cancelar? | El cliente hasta 2 h antes de la función (`ClientCancellationNotice`); el staff con su propia ruta. Cancelar libera las butacas porque el índice ignora las entradas canceladas | `PurchaseService.cs`, `PurchaseController.cs` (`mine/{id}/cancel` y `{id}/cancel`), [[0009-reglas-de-compra]] |
| ¿Cómo testean reglas que dependen de la hora? | Los servicios reciben un `TimeProvider`; en los tests se usa uno fijo | `CinemaClock.cs`, `CinemAPI.Tests/Fakes/FixedTimeProvider.cs` |
| ¿Qué protege lo que ya se vendió? | Reglas que devuelven 409: no se borra una función con entradas vendidas, no se da de baja una sala con funciones próximas y no se achica una sala si quedan butacas vendidas afuera | `Application/Services/ShowtimeService.cs`, `Application/Services/ScreenService.cs`, [[reglas-de-catalogo]] |

### EF Core y migraciones

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Code first? | Sí. Cada entidad tiene su `IEntityTypeConfiguration` y el contexto las aplica todas con `ApplyConfigurationsFromAssembly` | `Infrastructure/CinemAPIContext.cs`, `Infrastructure/Configurations/` |
| ¿Qué migraciones hay? | Once, desde `InitialCreate` hasta `AddSeatLayoutFeesAndPurchases` (butacas, cargos y compras con los índices filtrados) | `Infrastructure/Migrations/` |
| ¿Cómo se crea una? | `dotnet ef migrations add <Nombre> --project Infrastructure --startup-project WebApi` (la herramienta está en el manifiesto local, `dotnet tool restore`) | [[backend]], `backend/.config/dotnet-tools.json` |
| ¿Cómo se aplican en producción? | El workflow de deploy corre `dotnet ef database update` contra Azure SQL antes de publicar, abriendo y cerrando una regla de firewall para el runner | `.github/workflows/deploy-backend.yml`, [[deploy]] |
| ¿Cómo saben que una migración no rompe los datos que ya había? | Hay tests que cargan datos con la migración anterior, aplican la nueva y verifican que se conservan (por ejemplo, que las contraseñas siguen sirviendo después de `RenameUserPasswordToPasswordHash`) | `CinemAPI.Tests/Infrastructure/MigrationTests.cs` |
| ¿Por qué no EF InMemory en los tests? | Microsoft lo desaconseja y no respeta índices filtrados ni SQL real. Los tests de integración corren contra SQL Server | `CinemAPI.Tests/Infrastructure/SqlServerDatabaseFixture.cs`, [[testing-backend]] |
| ¿Cómo hacen los reportes? | Con LINQ que EF traduce a SQL (`GroupBy`, `Sum`, `Count`): la base hace las cuentas, no se traen todas las compras a memoria | `Infrastructure/Repositories/ReportRepository.cs`; test `ReportIntegrationTests` |

### TMDB (API externa)

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Cómo llaman a TMDB? | Con `IHttpClientFactory` (cliente con nombre `tmdb`) y dos políticas de Polly: reintentos con backoff exponencial y circuit breaker | `Infrastructure/ExternalServices/TmdbHandler.cs`, `PollyResiliencePolicies.cs`, [[0031-api-externa-tmdb-con-polly]] |
| ¿Qué pasa si TMDB está caído? | El servicio responde 503 con un mensaje para el usuario; el resto de la API sigue funcionando | `Application/Services/ExternalMovieService.cs` |
| ¿Qué es un circuit breaker? | Después de N fallas seguidas deja de llamar durante un rato y falla al instante; después prueba una vez para ver si se recuperó | `PollyResiliencePolicies.GetCircuitBreakerPolicy` |

### React y la cátedra (front)

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Cómo está organizado? | `api/` (único lugar con `fetch`), `components/<area>/<componente>/` (una carpeta camelCase por componente), `hooks/`, `helpers/`, `utils/`. `App.jsx` solo tiene las rutas | `frontend/src/`, [[0017-front-un-componente-por-carpeta-camelcase]] |
| ¿Dónde se hacen los pedidos al back? | En `api/<entidad>Api.js`, todos a través de `request()`, que pone la URL, el token y convierte un error de la API en un `Error` con el mensaje y el `status` | `frontend/src/api/httpClient.js` |
| ¿Cómo se maneja la sesión? | `AuthContext` con el token en `localStorage` (`cinemapi-token`), decodificado con `jwt-decode` para leer el rol y el vencimiento. Si la API responde 401, se cierra la sesión | `frontend/src/components/services/auth/AuthContextProvider.jsx`, [[0014-front-auth-con-context-y-jwt-decode]] |
| ¿Cómo protegen rutas? | `<Protected roles={[...]} />` sin path y con `<Outlet />`. Sin sesión redirige a `/login` guardando de dónde venía; con otro rol, a su inicio | `frontend/src/components/auth/protected/Protected.jsx`, `frontend/src/App.jsx` |
| ¿Por qué `useEffect` con arreglo de dependencias? | Para que el pedido corra al montar y cuando cambian esas dependencias, no en cada render. Con `ignore` se descarta la respuesta de un pedido viejo | `frontend/src/hooks/useEntityCrud.js` |
| ¿Cómo evitan repetir el ABM? | Genéricos `EntityForm`, `EntityCard` y `EntityGrid`, más el hook `useEntityCrud`. Cada entidad solo define sus campos | `frontend/src/components/ui/`, `frontend/src/components/catalog/*Fields.js`, [[0011-front-componentes-genericos]] |
| ¿Qué es estado y qué no? | Estado es lo que cambia y se ve en pantalla. Lo que se calcula a partir de otro estado o no cambia **no** va en `useState` (eso fue lo que marcaron con `useState(() => new Date())`) | [[devolucion-profesores-2026-12-01]], [[FIN-01]] |
| ¿Por qué no TypeScript, Redux, axios o Tailwind? | El stack es el de la cátedra: JavaScript, Context, `fetch` y react-bootstrap | [[stack]] |
| ¿Cómo avisan al usuario? | Toasts (react-toastify) en cada alta, edición, baja o error, y `ConfirmModal` antes de borrar o cancelar. Nada de `alert` ni `window.confirm` | `frontend/src/components/ui/notifications.js`, `frontend/src/components/ui/confirmModal/`, [[0015-front-notificaciones-toastify-y-confirm-modal]] |
| ¿Qué tests tiene el front? | Vitest + Testing Library: capa `api`, hooks, genéricos, campos y utilidades | `frontend/src/**/*.test.js(x)`, [[testing-frontend]] |

### React Native (mobile)

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Qué hace la app? | El caso de uso más simple: login, cartelera y "Mis entradas" (solo Client), contra la misma API. El registro se hace en la web | `mobile/App.js`, `mobile/screens/` |
| ¿Qué cambia respecto de React web? | Los mismos componentes funcionales y hooks, pero con componentes nativos (`View`, `Text`, `FlatList`) en vez de HTML, estilos con `StyleSheet.create` y navegación con React Navigation (pestañas) | `mobile/App.js`, `mobile/screens/BillboardScreen.js`, [[0021-mobile-react-navigation]] |
| ¿Por qué `FlatList` y no `map`? | Renderiza solo lo que está en pantalla y trae "tirar para recargar" (`onRefresh`) | `BillboardScreen.js` |
| ¿Cómo sabe a qué API llamar? | `EXPO_PUBLIC_API_URL` en `mobile/.env.local`; Expo expone al código las variables que empiezan con `EXPO_PUBLIC_` | `mobile/api/httpClient.js`, [[mobile]] |
| ¿Dónde guarda el token? | En el estado de `App.js`: al cerrar la app hay que volver a entrar. Para el alcance de la entrega alcanza y no suma librerías | `mobile/App.js` |

### Deploy

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Dónde está publicado? | API en Azure App Service (Linux, .NET 10), base en Azure SQL y front en Azure Static Web Apps, como la cátedra | [[deploy]], [[0028-deploy-en-azure]] |
| ¿Cómo se publica? | Con GitHub Actions al mergear a `main`: el back compila, aplica las migraciones y publica; el front compila con `VITE_API_URL` y sube `dist` | `.github/workflows/deploy-backend.yml`, `.github/workflows/deploy-frontend.yml` |
| ¿Dónde están los secretos? | Nunca en el repo. En Azure, en Key Vault, y el App Service los lee con su identidad administrada. GitHub entra a Azure con OIDC (credencial federada), sin contraseña guardada | [[deploy]] (sección "Qué está creado") |
| ¿Cómo sabe la API qué web puede llamarla? | CORS con la URL de la Static Web App en `Cors:AllowedOrigins` | `WebApi/Program.cs` (política `AllowReactApp`) |
| ¿Por qué un 404 al recargar `/cartelera` no pasa? | `staticwebapp.config.json` reescribe cualquier ruta a `index.html` y deja que la resuelva React Router | `frontend/public/staticwebapp.config.json` |
| ¿Cómo sabés que la API está viva? | `/api/health` con `MapHealthChecks`, y el workflow lo consulta después de publicar | `WebApi/Program.cs`, `deploy-backend.yml` |
| ¿Qué falló en el primer deploy? | Las migraciones no corrían porque en un checkout limpio faltaba `dotnet restore`. Se reprodujo en un clon limpio y se arregló | [[2026-12-05-primer-deploy]] |

### Tests y proceso

| Pregunta | Respuesta corta | Dónde se ve |
|---|---|---|
| ¿Qué testea el back? | Servicios con fakes, integración contra SQL Server (repositorios, compras, reportes), la API completa con `WebApplicationFactory` (autorización, compras), arquitectura y contrato | `backend/CinemAPI.Tests/`, [[testing-backend]] |
| ¿Cómo trabajan con Git? | `main` estable, `dev` de trabajo, una rama por tarea y PR a `dev`; el CI corre lint, build y tests en cada PR | [[0004-ramas-main-y-dev]], `.github/workflows/` |
| ¿Usaron IA? | Sí, como asistente, con reglas escritas en el repo (`AGENTS.md`, `brain/`). Todo lo que entra pasa por el CI y por la revisión antes de mergear, y lo que está en el repo lo sé explicar | `AGENTS.md`, [[como-revisar]] |

## Preguntas de "código de más" (el criterio de los profesores)

Las van a buscar. Respuesta y prueba:

- **"¿Esto ya no lo trae el framework?"** Los errores salen con `Problem(...)` y `AddProblemDetails()`; no hay handler propio ([[0029-errores-con-resultados-y-problem]]). La validación de formato es de `[ApiController]` con atributos. Las contraseñas usan `PasswordHasher<User>`.
- **"¿Por qué esto es estado?"** En el front, `useState` solo guarda lo que cambia por una acción del usuario o por una respuesta de la API ([[FIN-01]]).
- **"¿Validás dos veces?"** No: el back es la fuente de verdad. El front valida solo lo que evita un viaje inútil y muestra los mensajes del back.
- **"¿Por qué tantas carpetas de seguridad?"** Hay una sola, `Infrastructure/Security` ([[FIN-03]], [[0030-back-seguridad-en-infrastructure]]).
- **"¿Qué hace este código que nadie usa?"** El código muerto se sacó en [[FIN-01]] (front) y [[FIN-04]] (back).

## Ensayo

Lo hace Thiago con un cronómetro, en voz alta y con la web publicada:

- [ ] Demo completa (tabla del guion) en 10 minutos o menos.
- [ ] Cinco preguntas al azar de esta nota, respondidas abriendo el archivo en menos de un minuto cada una.
- [ ] Plan B: levantar todo en local.

Anotar acá lo que salió mal en el ensayo y corregirlo antes del 2026-12-14.
