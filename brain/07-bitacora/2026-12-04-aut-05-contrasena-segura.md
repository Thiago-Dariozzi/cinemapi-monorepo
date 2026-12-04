---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — AUT-05: contraseña segura en back y front

## Qué se hizo

- [[AUT-05]]: la contraseña pide entre 8 y 100 caracteres con al menos una mayúscula y una minúscula, en el back (`RegularExpression` en `RegisterRequest`, `CreateUserRequest` y `ChangePasswordRequest`, con el patrón en `PasswordRules`) y en el front (`validatePassword`), como dice [[0020-contrasena-segura-en-back-y-front]].
- `FieldInput` suma `helpText` para mostrar la regla debajo de los campos de contraseña nueva.
- 9 tests E2E nuevos en el back (378) y 8 en el front (126). Probado con Playwright y `curl` contra la API.
- [[AUT-02]] y [[AUT-03]] pasan a `hecha`.

## Decisiones

- Ninguna nueva: se aplica el ADR-0020. `helpText` es una extensión del genérico ([[0011-front-componentes-genericos]]).

## Notas afectadas

- [[AUT-05]], [[AUT-02]], [[AUT-03]], [[reglas-de-usuarios-y-roles]], [[contrato-api]] (también el 201 del registro), [[testing-backend]], [[testing-frontend]], [[FIN]].

## Pendientes

- Sigue [[ENT-01]].
