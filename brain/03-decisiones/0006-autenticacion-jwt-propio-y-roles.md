---
tipo: adr
id: "0006"
estado: aceptada
area: stack
fecha: 2026-10-26
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0006 — JWT propio y roles SuperAdmin / Admin / Client

## Contexto

La entrega final necesitaba login real con roles. ASP.NET Identity completo es más de lo que hace falta.

## Decisión

JWT propio (`JwtBearer`) que vence a las 8 h y no tiene refresh token. Las contraseñas se guardan con `PasswordHasher<User>`. Hay tres roles (`SuperAdmin`, `Admin`, `Client`) y tres políticas (`Staff`, `SuperAdminOnly`, `ClientOnly`). Las reglas que dependen del dato van en el servicio, con `ICurrentUser`. Los secretos van en user-secrets.

## Alternativas descartadas

- ASP.NET Identity completo: tablas y UI que no se usan.
- Sesión con cookies: el front y la cátedra trabajan con JWT.

## Consecuencias

Ver [[reglas-de-usuarios-y-roles]]. En el front, cómo se guarda el token cambia con [[0014-front-auth-con-context-y-jwt-decode]].
