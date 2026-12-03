---
tipo: adr
id: "0025"
estado: aceptada
area: stack
fecha: 2026-12-01
reemplaza:
reemplazada_por:
actualizado: 2026-12-01
---

# ADR-0025 — Back: qué se toma de la cátedra de backend y qué no

## Contexto

La auditoría [[BCK-01]] comparó `backend/` con los apuntes de la cátedra ([[catedra-backend]]). El back ya cumple la mayor parte; nueve puntos chocaban con un ADR o una convención decidida. Thiago decidió resolverlos caso por caso (2026-12-01). El [[0013-la-catedra-gana-sobre-decisiones-previas]] sigue siendo solo del front.

## Decisión

| Pregunta | Tema | Decisión | Por qué |
|---|---|---|---|
| P-10 | Contraseñas | Se mantiene `PasswordHasher<User>` (PBKDF2), no BCrypt | Es lo que documenta Microsoft ([[dotnet-oficial]]) y cambiar obliga a migrar los hashes. Sigue vigente [[0006-autenticacion-jwt-propio-y-roles]] |
| P-11 | Servicios de aplicación | Se mantienen las interfaces `I<X>Service` | La cátedra (§3) las pide cuando la implementación usa infraestructura, y los tests usan fakes |
| P-12 | Inyección por constructor | **Se adopta la cátedra:** campos `private readonly _x` en lugar de constructores primarios | No cambia comportamiento y es lo que el profesor ve al corregir ([[BCK-07]]) |
| P-13 | Repositorio base | Se mantiene `IBaseRepository<T>` (`GetAllAsync`, `GetByIdAsync(Guid)`, `ExistsAsync`, `Add`) | Ids `Guid`, baja lógica ([[0007-baja-logica-con-isactive]]) y edición sobre la entidad trackeada |
| P-14 | Autenticación | **Se adopta a medias:** la generación del token pasa a Infrastructure, como pide §3 y §8. Se mantienen la ruta `api/auth`, la sección `Jwt` y el vencimiento de 8 h | La ruta y la duración son contrato con el front; la sección `Jwt` está en los user-secrets de todos ([[BCK-09]]) |
| P-15 | Tests | Se mantienen los fakes propios y SQL Server LocalDB; no se suman FluentAssertions, Moq ni EF InMemory | Microsoft desaconseja fuertemente InMemory ([[dotnet-oficial]]); ver [[testing-backend]] |
| P-16 | DTOs | Se mantiene `Application/DTOs/<Plural>/` | Es solo el nombre de la carpeta y el cambio toca todos los DTO |

## Alternativas descartadas

- Adoptar todo lo de la cátedra: migración de contraseñas, cambio de contrato con el front y tests contra una base que no se comporta como la real.
- No adoptar nada: P-12 y P-14 no tienen costo de comportamiento y acercan el código a lo que se evalúa.

## Consecuencias

- Se descartan BCK-05, BCK-06, BCK-08, BCK-10 y BCK-11, que salieron de la auditoría [[BCK-01]] (quedan registradas acá).
- Quedan para hacer [[BCK-07]] y [[BCK-09]].
