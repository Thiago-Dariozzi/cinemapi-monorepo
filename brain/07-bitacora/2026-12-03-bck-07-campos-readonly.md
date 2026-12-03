---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — BCK-07: inyección con campos private readonly

## Qué se hizo

- [[BCK-07]]: las 31 clases que usaban constructores primarios pasaron a un constructor explícito que asigna campos `private readonly _x`, como la cátedra (§4). Son servicios, repositorios, controllers, `TmdbHandler` y `CinemAPIContext`.
- El orden quedó así en todas: campos, constantes, constructor y métodos. Los comentarios que explicaban un método siguen pegados a ese método.
- No cambia el comportamiento. DoD en verde (366 tests), y se probaron los endpoints principales contra la API levantada.
- Se actualizaron los ejemplos de las skills `dotnet-csharp`, `clean-architecture` y `efcore-data`, que mostraban constructores primarios.

## Decisiones

- Ninguna nueva: aplica [[0025-back-que-se-toma-de-la-catedra]] (P-12).
- Excepción anotada en [[BCK-07]] y en [[backend]]: `BaseRepository` sigue con la propiedad protegida `Context`, porque el campo `protected readonly _context` de la cátedra rompe el build por CA1051 (`TreatWarningsAsErrors`).

## Notas afectadas

- [[BCK-07]], [[backend]]

## Pendientes

- [[BCK-14]] (comentarios en inglés) toca los mismos archivos: conviene mergear BCK-07 antes de empezarla.
