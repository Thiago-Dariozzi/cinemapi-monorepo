---
tipo: adr
id: "0020"
estado: aceptada
area: producto
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-12-01
---

# ADR-0020 — Contraseña segura validada en back y front

## Contexto

Hoy el back solo valida el largo (8 a 100, en `RegisterRequest`, `CreateUserRequest` y `ChangePasswordRequest`) y el front solo pide 8 caracteres. La cátedra pide "más de 7 caracteres, con al menos una mayúscula y una minúscula (algunos apuntes también piden un número)" y validar en las dos capas ([[catedra-frontend]] §8).

## Decisión

La contraseña tiene entre 8 y 100 caracteres, con al menos una mayúscula y una minúscula, y se valida igual en el back (DataAnnotations) y en el front (`helpers/validations.js`). Si además exige un número está [A DEFINIR] (P-01).

## Alternativas descartadas

- Validar solo en el front: la cátedra pide las dos capas.

## Consecuencias

Tarea vertical [[AUT-05]]: back + front + tests. Las contraseñas existentes no se invalidan: la regla se aplica al registrarse, al crear un usuario y al cambiar la contraseña.

## Actualización (2026-12-01)

P-01 resuelta por Thiago: la contraseña **no** exige un número. La regla queda en 8 a 100 caracteres con al menos una mayúscula y una minúscula ([[AUT-05]]).
