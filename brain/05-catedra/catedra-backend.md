---
tipo: catedra
descripcion: Lo que se sabe de la cátedra de backend y lo que falta definir. El programa menciona Java/Spring Boot y el proyecto es .NET.
actualizado: 2026-11-30
---

# Cátedra de backend

## Lo que se sabe

- El programa analítico de la materia, citado en [[catedra-frontend]] §12, enseña el back con **Java y Spring Boot**: POM, paquetes, ORM (H2, MySQL o MongoDB), API REST, MVC, DTO, `ResponseEntity`, inyección de dependencias y HQL.
- El proyecto se hizo en **.NET 10 con Clean Architecture** ([[backend]]) y se entregó así el 27/10/2026.
- Los conceptos del programa tienen su equivalente en el proyecto:

| Programa (Spring Boot) | CinemAPI (.NET) |
|---|---|
| Controllers + `ResponseEntity` | Controllers + `ActionResult<T>` / ProblemDetails |
| DTO | `Application/DTOs` (records) |
| Inyección de dependencias | `AddApplication()` / `AddInfrastructure()` |
| ORM / JPA / HQL | EF Core + LINQ |
| H2 / MySQL | SQL Server LocalDB |

## Lo que falta definir

- [A DEFINIR] Si hay apuntes del profesor de backend con convenciones propias (como el CLAUDE.md del front). Si aparecen, van en esta carpeta como copia literal (`catedra-backend-apuntes.md`) y se genera la tarea [[BCK-01]].
- [A DEFINIR] Si la cátedra acepta formalmente el back en .NET. Hasta ahora, la entrega se hizo así sin objeciones registradas.

Ver [[preguntas-abiertas]].
