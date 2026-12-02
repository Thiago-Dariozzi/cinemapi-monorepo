---
id: BCK-01
titulo: "Auditar el back contra la cátedra de backend"
epica: BCK
tipo: docs
estado: hecha
depende_de: [FND-03]
orden: 40
archivos: ["brain/05-catedra/catedra-backend.md", "brain/05-catedra/dotnet-oficial.md", "brain/06-preguntas-abiertas/preguntas-abiertas.md", "brain/08-backlog/"]
actualizado: 2026-12-01
---

# BCK-01 — Auditar el back contra la cátedra de backend

Épica: [[BCK]]

## Descripción

Auditar el back contra los apuntes de la cátedra de backend ([[catedra-backend]], cargados el 2026-12-01) y generar tareas, como se hizo con el front. Lo que la cátedra no cubre se toma de [[dotnet-oficial]]. Decisión de Thiago (2026-12-01): los choques con un ADR o una convención ya decidida se resuelven **caso por caso**, con una pregunta abierta y la tarea bloqueada hasta decidirla.

## Criterios de aceptación

- [x] P-02 resuelta (apuntes en `05-catedra/catedra-backend.md`).
- [x] Hallazgos convertidos en tareas: [[BCK-02]] a [[BCK-04]] listas para tomar; BCK-05 a [[BCK-13]] bloqueadas por su pregunta abierta. Las respuestas (2026-12-01) están en [[0025-back-que-se-toma-de-la-catedra]]: se descartaron BCK-05, BCK-06, BCK-08, BCK-10 y BCK-11.
- [x] Fuentes oficiales para lo que la cátedra no cubre en [[dotnet-oficial]], cada una con su link.

## Hallazgos (auditoría del 2026-12-01)

**Ya cumple** (evidencia en el código):

| Cátedra | Cómo está en `backend/` |
|---|---|
| §3 Capas y dependencias | Domain sin referencias; Application → Domain; Infrastructure → Application; WebApi → Application + Infrastructure. Lo verifica `LayerDependencyTests` |
| §3 Interfaces de repositorio en Domain, implementación en Infrastructure | `Domain/Interfaces`, `Infrastructure/Repositories` |
| §4 Nullable, ImplicitUsings, namespaces por archivo, async sin `async void`, `AddScoped` | `Directory.Build.props`, todo el código |
| §5 Controllers finos, `api/[controller]`, DTO en el body, `[Authorize]` | `WebApi/Controllers` |
| §6 Mapeo manual entidad ↔ DTO, sin devolver entidades | `Application/Mappings`, `ContractTests` |
| §7 `BaseRepository<T>` abstracta con el contexto inyectado; repositorios que heredan; Fluent API; `SaveChangesAsync` | `Infrastructure/Repositories`, `Configurations`, `IUnitOfWork` |
| §8 Login por POST, 401 con credenciales malas, email único, claims `sub` y `role`, HmacSha256, `UseAuthentication` antes de `UseAuthorization` | `AuthController`, `JwtTokenGenerator`, `Program.cs` |
| §10 xUnit (`[Fact]`, `[Theory]`), `_sut`, nombres `Metodo_Escenario_Resultado`, coverlet, `WebApplicationFactory` | `CinemAPI.Tests` |
| §11 CORS restringido al front | `Cors:AllowedOrigins` |
| §14 Nada de lo que no hay que copiar: sin `StackTrace` en errores, sin `async void`, sin `AllowAnyOrigin`, sin secretos en `appsettings` | `AppSettingsTests` |

**Brechas sin conflicto** → tareas listas: [[BCK-02]] (`dotnet-ef` como herramienta local), [[BCK-03]] (`#region` en `Program.cs` y `health`), [[BCK-04]] (`Trait` por categoría y cobertura).

**Choques con un ADR o una convención** → pregunta abierta + tarea bloqueada:

| Tema | Pregunta | Tarea (decisión del 2026-12-01) |
|---|---|---|
| BCrypt vs `PasswordHasher` | P-10 | ~~BCK-05~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| Servicios sin interfaz | P-11 | ~~BCK-06~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| Campos `_x` vs constructores primarios | P-12 | [[BCK-07]] |
| `IBaseRepository` con `Get<TId>`/`Update`/`Delete` | P-13 | ~~BCK-08~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| Estructura de la autenticación | P-14 | [[BCK-09]] |
| FluentAssertions, Moq y EF InMemory | P-15 | ~~BCK-10~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| `Application/Models` vs `Application/DTOs` | P-16 | ~~BCK-11~~ descartada ([[0025-back-que-se-toma-de-la-catedra]]) |
| API externa con `IHttpClientFactory` y Polly | P-17 | [[BCK-12]] |
| Deploy en Azure | P-07 | [[BCK-13]] |

**No aplica:** §12 pide un `username` alfanumérico de hasta 13 caracteres; CinemAPI usa nombre y email, sin `username`. La regla de contraseña es P-01 / [[AUT-05]].

## Archivos

- `brain/05-catedra/catedra-backend.md` (copia literal de los apuntes) y `brain/05-catedra/dotnet-oficial.md`
- `brain/06-preguntas-abiertas/preguntas-abiertas.md`, `brain/08-backlog/` (tareas BCK-02 a BCK-13, épica y backlog)
- `.claude/settings.json` (la copia literal no se edita), `.claude/hooks/session-start.mjs` (no carga las preguntas resueltas), `.claude/skills/tarea/contexto.mjs` (suma `dotnet-oficial` a las tareas del back)

## Reglas

- [[catedra-backend]]
- [[dotnet-oficial]]

## Depende de

- [[FND-03]]

## Cómo revisar

**Notas leídas**

- Con `/tarea BCK-01`: la nota de la tarea, [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[catedra-backend]] (versión anterior), [[como-revisar]], [[backend]], [[testing-backend]] y [[stack]]. Aparte: [[0005-backend-services-repositories-controllers]], [[0006-autenticacion-jwt-propio-y-roles]], [[0008-errores-como-problemdetails]], [[0013-la-catedra-gana-sobre-decisiones-previas]] y [[BCK]].

**Ya verificado**

- El cuerpo de `catedra-backend.md` es idéntico al archivo subido.
- Cada afirmación de los hallazgos sale del código; las 19 páginas oficiales se abrieron y cada regla sale de una frase leída.
- Sin links rotos nuevos; el hook queda bajo el tope y `/tarea BCK-02` carga las notas nuevas.
- **No verificado:** no hay código; el PR no corre CI.

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | Esta nota, "Hallazgos" | Leerla | Lo que cumple, las tres tareas listas y la tabla de choques |
| 2 | [[preguntas-abiertas]] | Leer P-10 a P-17 | Cada una con su recomendación; decidir las que se puedan |

Mirar: [[dotnet-oficial]] (cada regla con su link) y [[BCK-02]] a [[BCK-04]].

## Notas

- Las fuentes oficiales se leyeron en learn.microsoft.com el 2026-12-01 (se permitió ese host en el entorno de Claude en la nube).
- La salida del hook quedó en 8.322 caracteres (tope 9.000): si las preguntas abiertas siguen creciendo, hay que achicar otra sección.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/12
