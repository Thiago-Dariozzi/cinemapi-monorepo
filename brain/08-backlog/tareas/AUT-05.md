---
id: AUT-05
titulo: "Contraseña segura en back y front"
epica: AUT
tipo: feature
estado: en revision
depende_de: [BAS-05]
orden: 16
archivos: ["backend/Application/DTOs/PasswordRules.cs", "backend/Application/DTOs/Auth/RegisterRequest.cs", "backend/Application/DTOs/Auth/ChangePasswordRequest.cs", "backend/Application/DTOs/Users/CreateUserRequest.cs", "backend/CinemAPI.Tests/WebApi/PasswordValidationApiTests.cs", "frontend/src/helpers/validations.js", "frontend/src/components/ui/fieldInput/FieldInput.jsx", "frontend/src/auth/authFields.js", "frontend/src/components/Users/userFields.jsx"]
actualizado: 2026-12-04
---

# AUT-05 — Contraseña segura en back y front

Épica: [[AUT]]

## Descripción

Tarea vertical ([[0020-contrasena-segura-en-back-y-front]]): la misma regla en las dos capas.

## Criterios de aceptación

- [x] P-01 resuelta: no exige número; 8 a 100 caracteres con mayúscula y minúscula.
- [x] Back: `RegularExpression` con un mensaje en español en los tres requests, más tests de contrato o de API.
- [x] Front: `validatePassword` con la misma regla y un texto de ayuda en el campo.
- [x] [[contrato-api]] y [[reglas-de-usuarios-y-roles]] actualizadas.
- [x] DoD de `backend/` en verde (`dotnet build`, `dotnet test`, `dotnet format --verify-no-changes`).
- [x] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `backend/Application/DTOs/PasswordRules.cs` (nuevo): el patrón y el mensaje, compartidos por los tres requests
- `backend/Application/DTOs/Auth/RegisterRequest.cs`
- `backend/Application/DTOs/Auth/ChangePasswordRequest.cs`
- `backend/Application/DTOs/Users/CreateUserRequest.cs`
- `backend/CinemAPI.Tests/WebApi/PasswordValidationApiTests.cs` (nuevo)
- `frontend/src/helpers/validations.js` (+ test)
- `frontend/src/components/ui/fieldInput/FieldInput.jsx` (+ test): `helpText` en el campo
- `frontend/src/auth/authFields.js` y `frontend/src/components/Users/userFields.jsx`: el texto de ayuda en los campos de contraseña
- `frontend/src/components/auth/register/Register.test.jsx`

## Reglas

- [[catedra-frontend]] §8
- [[0020-contrasena-segura-en-back-y-front]]

## Depende de

- [[BAS-05]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/AUT-05.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/03-decisiones/0020-contrasena-segura-en-back-y-front.md`
- `brain/04-arquitectura/contrato-api.md`
- `brain/02-dominio/reglas-de-usuarios-y-roles.md`
- `brain/05-catedra/catedra-frontend.md` (§8)
- `brain/como-revisar.md`
- `brain/04-arquitectura/frontend.md`
- `brain/04-arquitectura/testing-frontend.md`
- `brain/04-arquitectura/stack.md`
- `brain/05-catedra/react-oficial.md`
- `brain/04-arquitectura/backend.md`
- `brain/04-arquitectura/testing-backend.md`
- `brain/05-catedra/catedra-backend.md`
- `brain/05-catedra/dotnet-oficial.md`
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- Back: `dotnet build` sin errores, `dotnet format --verify-no-changes` limpio y `dotnet test` 378/378 (9 nuevos en `PasswordValidationApiTests`, categoría `E2E`), contra SQL Server en Linux con la cadena de conexión cambiada solo para correrlos (no se commitea).
- Front: `npm run lint` sin errores, `npm run build` y `npm run test` 126/126 (8 nuevos: `validatePassword` con y sin mayúscula y minúscula, `Register` con una contraseña débil y `FieldInput` con y sin `helpText`).
- Contra la API real: `POST /api/auth/register` con `clave-12345` → 400 con `errors.Password` = "La contraseña debe tener al menos una mayúscula y una minúscula.".
- Con Playwright contra la API (1280 px y 390 px):
  - `/registro` muestra la regla debajo de la contraseña; con `clave-segura1` aparece el error en el campo y no se llama a la API; con `Clave-segura1` entra y queda en `/cartelera`;
  - `/panel/perfil`: `CLAVE-NUEVA1` da el error y `Clave-Nueva1` cambia la contraseña con el toast de éxito;
  - `/admin/clientes` (como Admin): `CLAVE12345` en "Contraseña inicial" da el error, con la regla debajo;
  - en el celular no hay scroll horizontal. Sin errores en la consola.
- No verificado: el CI en Windows con LocalDB (se ve en el PR).

### Revisión rápida

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `/registro` | Mirar el campo "Contraseña" | Debajo dice "Entre 8 y 100 caracteres, con al menos una mayúscula y una minúscula." |
| 2 | `/registro` | Registrarse con `clave-segura1` | Error en el campo y no se crea la cuenta; con `Clave-segura1` entra a la cartelera |
| 3 | Swagger o `curl` | `POST /api/auth/register` con `password: "clave-12345"` | 400 con el mensaje de mayúscula y minúscula en `errors.Password` |

Mirar en el código:

- `backend/Application/DTOs/PasswordRules.cs`: el patrón que usan los tres requests.
- `frontend/src/helpers/validations.js`: `validatePassword` con la misma regla.
- `frontend/src/components/ui/fieldInput/FieldInput.jsx`: `helpText` con `aria-describedby`.

## Notas

- El patrón usa `\p{Lu}` y `\p{Ll}` (en el front, `/\p{Lu}/u` y `/\p{Ll}/u`) para que cuenten `Ñ` o `Á`; en .NET `RegularExpression` exige que el patrón cubra todo el valor, por eso termina en `.*$`.
- El patrón y el mensaje del back viven en `PasswordRules` (constantes, porque un atributo solo acepta constantes) para no repetirlos en tres DTOs.
- `FieldInput` suma `helpText` (un `Form.Text` asociado con `aria-describedby`), que se usa en los tres campos de contraseña nueva; el placeholder "Mínimo 8 caracteres" del alta de usuarios se reemplaza por ese texto. `MIN_PASSWORD_LENGTH` deja de exportarse.
- El login no aplica la regla: solo pide que no esté vacía, para no dejar afuera contraseñas viejas.
- El contrato decía `POST /register` → `AuthResponse`; responde 201 (`CreatedAtAction`). Se corrigió [[contrato-api]].
- En la misma rama, [[AUT-02]] y [[AUT-03]] pasan a `hecha` (#37 y #38 mergeados).
- PR: [#39](https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/39)
