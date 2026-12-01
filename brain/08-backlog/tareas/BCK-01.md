---
id: BCK-01
titulo: "Auditar el back contra la cátedra de backend"
epica: BCK
tipo: docs
estado: en revision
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
- [x] Hallazgos convertidos en tareas: [[BCK-02]] a [[BCK-04]] listas para tomar; [[BCK-05]] a [[BCK-13]] bloqueadas por su pregunta abierta.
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

| Tema | Pregunta | Tarea |
|---|---|---|
| BCrypt vs `PasswordHasher` | P-10 | [[BCK-05]] |
| Servicios sin interfaz | P-11 | [[BCK-06]] |
| Campos `_x` vs constructores primarios | P-12 | [[BCK-07]] |
| `IBaseRepository` con `Get<TId>`/`Update`/`Delete` | P-13 | [[BCK-08]] |
| Estructura de la autenticación | P-14 | [[BCK-09]] |
| FluentAssertions, Moq y EF InMemory | P-15 | [[BCK-10]] |
| `Application/Models` vs `Application/DTOs` | P-16 | [[BCK-11]] |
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

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Las fuentes oficiales se leyeron en learn.microsoft.com el 2026-12-01 (se permitió ese host en el entorno de Claude en la nube).
- La salida del hook quedó en 8.322 caracteres (tope 9.000): si las preguntas abiertas siguen creciendo, hay que achicar otra sección.
- PR:
