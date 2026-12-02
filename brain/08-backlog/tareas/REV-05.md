---
id: REV-05
titulo: "Revisar archivo por archivo: backend/WebApi"
epica: REV
tipo: chore
estado: bloqueada
depende_de: [FIN-06]
orden: 73
archivos: ["backend/WebApi"]
actualizado: 2026-12-02
---

# REV-05 — Revisar archivo por archivo: backend/WebApi

Épica: [[REV]]

## Descripción

Revisión de cada archivo de `backend/WebApi` después de la entrega final, con el criterio de la devolución de los profesores. Cada hallazgo se corrige en esta tarea si es chico, o se anota como tarea `fix` si es grande. Criterio:
- **Código de más:** estado de React que nadie actualiza, validaciones que ya hace el framework o el back, manejadores propios de algo que ya viene (errores, 404), abstracciones con un solo uso, código muerto.
- **Errores:** casos borde, `null`, async sin `await`, errores tragados (`console.error` sin aviso al usuario), fechas y zonas horarias.
- **Malas prácticas de la cátedra:** [[catedra-frontend]] §13 y [[catedra-backend]] §14 (qué evitar).
- **Estilo:** nombres, comentarios ([[0026-back-comentarios-puntuales-en-ingles]], [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]), duplicación.
- **Tests:** que el comportamiento del archivo esté cubierto.

## Criterios de aceptación

- [ ] Cada archivo de la lista revisado y tildado.
- [ ] Hallazgos corregidos o anotados como tareas `fix`.
- [ ] DoD de la carpeta en verde.

### Archivos a revisar

- [ ] `backend/WebApi/.gitignore`
- [ ] `backend/WebApi/Controllers/AuthController.cs`
- [ ] `backend/WebApi/Controllers/FeeController.cs`
- [ ] `backend/WebApi/Controllers/GenreController.cs`
- [ ] `backend/WebApi/Controllers/MovieController.cs`
- [ ] `backend/WebApi/Controllers/PurchaseController.cs`
- [ ] `backend/WebApi/Controllers/ReportsController.cs`
- [ ] `backend/WebApi/Controllers/ScreenController.cs`
- [ ] `backend/WebApi/Controllers/ShowtimeController.cs`
- [ ] `backend/WebApi/Controllers/UserController.cs`
- [ ] `backend/WebApi/ErrorHandling/GlobalExceptionHandler.cs`
- [ ] `backend/WebApi/Program.cs`
- [ ] `backend/WebApi/Properties/launchSettings.json`
- [ ] `backend/WebApi/Security/BearerSecurityTransformer.cs`
- [ ] `backend/WebApi/Security/ClaimNames.cs`
- [ ] `backend/WebApi/Security/HttpCurrentUser.cs`
- [ ] `backend/WebApi/Security/JwtOptions.cs`
- [ ] `backend/WebApi/Security/JwtTokenGenerator.cs`
- [ ] `backend/WebApi/Security/Policies.cs`
- [ ] `backend/WebApi/Security/SecurityServiceCollectionExtensions.cs`
- [ ] `backend/WebApi/WebApi.csproj`
- [ ] `backend/WebApi/WebApi.http`
- [ ] `backend/WebApi/appsettings.Development.json`
- [ ] `backend/WebApi/appsettings.json`

## Archivos

- `backend/WebApi`

## Reglas

- [[catedra-frontend]]
- [[catedra-backend]]
- [[react-oficial]]
- [[dotnet-oficial]]

## Depende de

- [[FIN-06]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- La lista se generó el 2026-12-02 con `git ls-files`. Antes de empezar, regenerarla: la épica [[FIN]] cambia archivos.
- Bloqueada hasta cerrar la entrega final ([[FIN-06]]).
- PR:
