---
id: BCK-07
titulo: "Inyección por constructor con campos private readonly"
epica: BCK
tipo: refactor
estado: en revision
depende_de: [BCK-01]
orden: 52
archivos: ["backend/Application/Services/", "backend/Infrastructure/Repositories/", "backend/WebApi/Controllers/"]
actualizado: 2026-12-03
---

# BCK-07 — Inyección por constructor con campos private readonly

Épica: [[BCK]]

## Descripción

La cátedra inyecta por constructor en campos `private readonly` con guion bajo (`_repo`, `_context`, §4). El proyecto usa constructores primarios de C# 12 en 31 clases (servicios, repositorios, controllers y seguridad), que Microsoft muestra para la inyección ([[dotnet-oficial]]).

## Criterios de aceptación

- [x] P-12 respondida: se adopta la cátedra ([[0025-back-que-se-toma-de-la-catedra]]).
- [x] La regla va a [[backend]] y a la skill `dotnet-csharp`.
- [x] Servicios, repositorios y controllers con constructor explícito y campos `private readonly _x`. Sin cambios de comportamiento. Son 31 clases: 10 servicios, 11 repositorios (con `BaseRepository`), 9 controllers, `TmdbHandler` y `CinemAPIContext` (este solo pasa `options` a `: base(options)`).
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Application/Services/`
- `backend/Infrastructure/Repositories/`
- `backend/WebApi/Controllers/`

## Reglas

- [[0025-back-que-se-toma-de-la-catedra]]
- [[catedra-backend]] §4
- [[dotnet-oficial]] (constructores primarios)

## Depende de

- [[BCK-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/BCK-07.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/05-catedra/dotnet-oficial.md`
- `brain/03-decisiones/0025-back-que-se-toma-de-la-catedra.md`
- `brain/04-arquitectura/backend.md`
- `brain/05-catedra/catedra-backend.md` (§4 inyección y §6 `BaseRepository`)
- `brain/como-revisar.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/contrato-api.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `dotnet build CinemAPI.slnx` sin warnings (con `TreatWarningsAsErrors`) y `dotnet format CinemAPI.slnx --verify-no-changes` sin cambios.
- `dotnet test CinemAPI.slnx`: 366/366. Los de integración corrieron contra un SQL Server local, porque en la sesión en la nube no hay LocalDB; la cadena de conexión se cambió solo para correrlos y no se commiteó.
- Ningún parámetro ni variable local tenía el mismo nombre que un parámetro del constructor. Así, renombrar `x` a `_x` no cambia a qué se refiere ninguna línea.
- Prueba contra la API levantada con `dotnet run` (usuarios demo):
  - `GET` de géneros, cartelera, salas, funciones, cargo vigente, reporte de ventas, ventas, usuarios y búsqueda en TMDB → 200;
  - `GET /api/purchase/mine` con el cliente → 200;
  - un género que no existe → 404;
  - un género repetido → 409.
- No verificado: los tests con LocalDB en Windows (lo corre el CI).

### Revisión rápida

Para probar:

1. Con `dotnet run --project WebApi`, ingresar desde el front y recorrer cartelera, compras y el ABM de géneros: todo funciona igual que antes.

Para mirar:

1. `backend/Application/Services/FeeService.cs`: campos `private readonly _x`, constantes y después el constructor que los asigna.
2. `backend/Infrastructure/Repositories/BaseRepository.cs`: el contexto queda en la propiedad protegida `Context` (ver Notas).
3. `backend/WebApi/Controllers/MovieController.cs`: el controller como en el ejemplo de la cátedra (§5).

## Notas

- Decidido en [[0025-back-que-se-toma-de-la-catedra]] (P-12).
- **Excepción: `BaseRepository`.** La cátedra usa `protected readonly _context` (§6). El analizador lo rechaza con CA1051 (no declarar campos de instancia visibles), y con `TreatWarningsAsErrors` el build falla. Por eso el contexto sigue en la propiedad `protected CinemAPIContext Context { get; }`, asignada en el constructor. Los repositorios hijos llaman a `: base(context)`, como en la cátedra.
- Orden dentro de cada clase: campos `private readonly`, constantes, constructor y después los métodos. Los comentarios que explicaban un método quedaron pegados a ese método.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/31
