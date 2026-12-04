---
tipo: dominio
descripcion: Reglas de usuarios, autenticación, contraseñas y permisos por rol. Fuente, backend/Application/Services (UserRules, UserService, AuthService).
actualizado: 2026-12-04
---

# Reglas de usuarios y roles

## Autenticación ([[0006-autenticacion-jwt-propio-y-roles]])

- `POST /api/auth/login` devuelve `{ token, expiresAt, user: { id, name, email, role, isActive } }`. El JWT vence a las **8 h** y no hay refresh token.
- Claims del token: `sub` (id), `email`, `name` y `role`. El token se revalida en cada pedido: si el usuario se da de baja o le cambian el rol, el token deja de servir enseguida.
- Credenciales incorrectas: 401 con un mensaje único ("Email o contraseña incorrectos"), sin revelar qué dato falló.
- El registro público (`POST /api/auth/register`) siempre crea un `Client`.
- Contraseñas: `PasswordHasher<User>` (PBKDF2 con salt). El hash nunca sale de la API.

## Contraseña

Entre 8 y 100 caracteres, con al menos una mayúscula y una minúscula; no exige un número ([[0020-contrasena-segura-en-back-y-front]], [[AUT-05]]). Cuentan las letras con tilde o ñ (`\p{Lu}` y `\p{Ll}`).

| Capa | Dónde | Mensajes |
|---|---|---|
| Back | `StringLength` + `RegularExpression(PasswordRules.CasePattern)` en `RegisterRequest`, `CreateUserRequest` y `ChangePasswordRequest` (`Application/DTOs/PasswordRules.cs`) | 400 con `errors.Password` (o `errors.NewPassword`): "La contraseña debe tener entre 8 y 100 caracteres." y "La contraseña debe tener al menos una mayúscula y una minúscula." |
| Front | `validatePassword` en `helpers/validations.js`, usada en el registro, el cambio de contraseña y el alta de usuarios | Los mismos, debajo del campo, más el texto de ayuda `PASSWORD_HELP_TEXT` ([[catedra-frontend]] §8: "validá en ambas capas") |

Las contraseñas que ya existen no se invalidan: la regla se aplica al registrarse, al crear un usuario y al cambiar la contraseña. El login solo pide que no esté vacía.

## Email

- Obligatorio, con formato válido y de hasta 150 caracteres.
- Es único **contando también a los usuarios dados de baja**: 409 "Ya existe un usuario con ese email."

## Quién ve y administra a quién (`UserRules`)

| Actor | Ve | Administra (alta, edición, baja, reactivación) |
|---|---|---|
| SuperAdmin | SuperAdmin, Admin, Client | Admin, Client |
| Admin | Client | Client |
| Client | — | — (solo su perfil, vía `/api/auth/me`) |

- Nadie crea ni edita SuperAdmins por la API: el inicial sale del seed (`SeedSuperAdmin:*`).
- Nadie se da de baja a sí mismo: 403 "No podés darte de baja a vos mismo."
- Siempre queda al menos un SuperAdmin activo: 403 "No se puede dar de baja al último SuperAdmin activo."
- Reactivar a un usuario activo: 409 "El usuario ya está activo."
- Ver un usuario de un rol que no corresponde: 403 "No tenés permiso para ver este usuario."

## Perfil

- `PUT /api/auth/me`: solo cambia el nombre.
- `PUT /api/auth/password`: pide la contraseña actual (400 "La contraseña actual no es correcta.").
