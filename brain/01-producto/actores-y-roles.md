---
tipo: producto
descripcion: Quién usa el sistema y qué puede hacer cada rol.
actualizado: 2026-11-30
---

# Actores y roles

Los roles son constantes del back (`backend/Domain/Entities/Roles.cs`) y del front (`frontend/src/auth/roles.js`). Viajan en el claim `role` del JWT. Las reglas detalladas están en [[reglas-de-usuarios-y-roles]].

| Actor | Rol | Puede |
|---|---|---|
| Visitante | (sin sesión) | Ver la cartelera, filtrar por día y género, ver la ficha y los horarios. Al tocar "Comprar" se le pide ingresar, y después vuelve a la película |
| Cliente | `Client` | Registrarse solo, comprar entradas (máximo 10 por compra), ver "Mis entradas", cancelar sus compras hasta 2 h antes de la función, editar su perfil y cambiar la contraseña |
| Administrador | `Admin` | Catálogo (películas, géneros, salas y funciones), ventas (filtros y cancelación de cualquier compra), reportes, clientes (búsqueda, baja y reactivación) |
| Superadministrador | `SuperAdmin` | Todo lo del Admin, más administradores (alta con contraseña inicial, edición, baja y reactivación) y cargos (ABM y cuál está vigente) |

## Políticas del back

| Política | Roles |
|---|---|
| `Staff` | Admin, SuperAdmin |
| `SuperAdminOnly` | SuperAdmin |
| `ClientOnly` | Client |

El front solo **esconde** pantallas. Quien autoriza de verdad es la API: un cliente que fuerza una URL del staff recibe 403.

## Usuarios de prueba

Existen solo con la API en el ambiente Development:
- `admin@cinemapi.com` y `cliente@cinemapi.com`, con la contraseña de `DemoUsers:Password` (en user-secrets).
- El SuperAdmin inicial sale de `SeedSuperAdmin:*` (también en user-secrets).

**Nunca** se escriben contraseñas en el vault ni en el código.
