---
tipo: dominio
descripcion: Reglas de usuarios, autenticación, contraseñas y permisos por rol. Fuente, backend/Application/Services (UserRules, UserService, AuthService).
actualizado: 2026-11-30
---

# Reglas de usuarios y roles

## Autenticación ([[0006-autenticacion-jwt-propio-y-roles]])

- `POST /api/auth/login` devuelve `{ token, expiresAt, user: { id, name, email, role, isActive } }`. El JWT vence a las **8 h** y no hay refresh token.
- Claims del token: `sub` (id), `email`, `name` y `role`. El token se revalida en cada pedido: si el usuario se da de baja o le cambian el rol, el token deja de servir enseguida.
- Credenciales incorrectas: 401 con un mensaje único ("Email o contraseña incorrectos"), sin revelar qué dato falló.
- El registro público (`POST /api/auth/register`) siempre crea un `Client`.
- Contraseñas: `PasswordHasher<User>` (PBKDF2 con salt). El hash nunca sale de la API.

## Contraseña

| Capa | Regla hoy | Regla objetivo |
|---|---|---|
| Back (`RegisterRequest`, `CreateUserRequest`, `ChangePasswordRequest`) | 8 a 100 caracteres | La de [[0020-contrasena-segura-en-back-y-front]] |
| Front (`auth/authFields.js`, `Users/userFields.jsx`) | Al menos 8 caracteres | La misma que el back ([[catedra-frontend]] §8: "validá en ambas capas") |

Si la contraseña exige o no un número está [A DEFINIR] ([[preguntas-abiertas]]).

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
