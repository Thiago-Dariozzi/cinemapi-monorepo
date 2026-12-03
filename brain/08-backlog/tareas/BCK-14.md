---
id: BCK-14
titulo: "Comentarios del back: solo los puntuales, en inglés"
epica: BCK
tipo: chore
estado: en revision
depende_de: [BCK-01]
orden: 59
archivos: ["backend/"]
actualizado: 2026-12-03
---

# BCK-14 — Comentarios del back: solo los puntuales, en inglés

Épica: [[BCK]]

## Descripción

Según [[0026-back-comentarios-puntuales-en-ingles]], en `backend/` se sacan los comentarios que repiten lo que el código dice, y los que explican un porqué que el código no muestra quedan en inglés.

## Criterios de aceptación

- [x] Sin comentarios en español en `backend/` (salvo los mensajes al usuario, que no son comentarios). Incluye `CinemAPI.Tests`, `.editorconfig`, `Directory.Build.props` y los `.csproj`.
- [x] Los que quedan explican un porqué (por ejemplo `IgnoreQueryFilters()`, transacciones, índices filtrados) y están en inglés.
- [x] Las migraciones generadas por EF no se tocan.
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/`

## Reglas

- [[0026-back-comentarios-puntuales-en-ingles]]
- [[backend]]

## Depende de

- [[BCK-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/BCK-14.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/03-decisiones/0026-back-comentarios-puntuales-en-ingles.md`
- `brain/04-arquitectura/backend.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/catedra-backend.md`
- `brain/05-catedra/dotnet-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- Se revisaron uno por uno los comentarios de los 146 archivos `.cs` que tenían alguno (sin contar las migraciones).
  - Los que repetían lo que dice el código se borraron. Por ejemplo: "Calculada: no se guarda en la base" arriba de `Capacity => Rows * SeatsPerRow`, el redondeo arriba de `MidpointRounding.AwayFromZero`, o "Soft delete" arriba de `IsActive`.
  - Los que explican un porqué se tradujeron al inglés. Por ejemplo: los `IgnoreQueryFilters()`, el orden de guardado de los cargos, los índices filtrados, la collation de los géneros y los casos límite de los tests.
  - Antes había 499 líneas de comentario y ahora quedan 460, todas en inglés.
- Una búsqueda de palabras en español (`que`, `la`, `de`, `el`, `para`, tildes y eñes) en los comentarios no encuentra ninguna. Los únicos resultados son textos de la UI citados entre comillas ("Estreno: 1 de enero de 1", "Sugerido: $0") y nombres de géneros de ejemplo ("Acción", "Año").
- `git diff` no toca `Infrastructure/Migrations`.
- `dotnet build CinemAPI.slnx` sin warnings, `dotnet format CinemAPI.slnx --verify-no-changes` sin cambios y `dotnet test CinemAPI.slnx` 366/366. Los de integración corrieron contra un SQL Server local; la cadena de conexión se cambió solo para correrlos y no se commiteó.
- No verificado: los tests con LocalDB en Windows (lo corre el CI). Solo cambian comentarios, así que no se levantó la API.

### Revisión rápida

Para probar:

1. No hace falta levantar nada: solo cambian comentarios. Alcanza con que el CI esté en verde.

Para mirar:

1. `backend/Infrastructure/Repositories/ShowtimeRepository.cs`: el comentario del `IgnoreQueryFilters()`, un porqué que el código no muestra.
2. `backend/Domain/Entities/Showtime.cs`: se borraron los comentarios que repetían el código.
3. `backend/CinemAPI.Tests/Application/Services/ShowtimeServiceTests.cs`: los casos límite del solapamiento, traducidos.

## Notas

- Sale de la rama de [[BCK-07]] (`bck-07-campos-readonly`), que toca los mismos archivos: se mergea después de ese PR.
- `WebApi/WebApi.http` queda en español: no es código sino una guía para personas (como el README), con los pasos para probar la API.
- También se tradujeron los comentarios de los ejemplos de código de las skills `clean-architecture`, `efcore-data` y `testing-dotnet`, y la skill `dotnet-csharp` suma la regla.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/32
