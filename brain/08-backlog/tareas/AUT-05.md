---
id: AUT-05
titulo: "Contraseña segura en back y front"
epica: AUT
tipo: feature
estado: pendiente
depende_de: [BAS-05]
orden: 16
archivos: ["backend/Application/DTOs/Auth/RegisterRequest.cs", "backend/Application/DTOs/Auth/ChangePasswordRequest.cs", "backend/Application/DTOs/Users/CreateUserRequest.cs", "backend/CinemAPI.Tests/", "frontend/src/helpers/validations.js"]
actualizado: 2026-12-01
---

# AUT-05 — Contraseña segura en back y front

Épica: [[AUT]]

## Descripción

Tarea vertical ([[0020-contrasena-segura-en-back-y-front]]): la misma regla en las dos capas.

## Criterios de aceptación

- [x] P-01 resuelta: no exige número; 8 a 100 caracteres con mayúscula y minúscula.
- [ ] Back: `RegularExpression` con un mensaje en español en los tres requests, más tests de contrato o de API.
- [ ] Front: `validatePassword` con la misma regla y un texto de ayuda en el campo.
- [ ] [[contrato-api]] y [[reglas-de-usuarios-y-roles]] actualizadas.
- [ ] DoD de `backend/` en verde (`dotnet build`, `dotnet test`, `dotnet format --verify-no-changes`).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `backend/Application/DTOs/Auth/RegisterRequest.cs`
- `backend/Application/DTOs/Auth/ChangePasswordRequest.cs`
- `backend/Application/DTOs/Users/CreateUserRequest.cs`
- `backend/CinemAPI.Tests/`
- `frontend/src/helpers/validations.js`

## Reglas

- [[catedra-frontend]] §8
- [[0020-contrasena-segura-en-back-y-front]]

## Depende de

- [[BAS-05]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
