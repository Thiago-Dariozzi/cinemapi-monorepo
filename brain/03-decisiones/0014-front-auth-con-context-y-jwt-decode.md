---
tipo: adr
id: "0014"
estado: aceptada
area: stack
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0014 — Front: autenticación con AuthContext y jwt-decode

## Contexto

Hoy la sesión es un store externo (`auth/session.js` + `useSyncExternalStore`). La cátedra enseña `AuthContext` ([[catedra-frontend]] §8 y §9) y `jwt-decode` para la expiración (§2 y §7).

## Decisión

`components/services/auth/auth.context.jsx` + `AuthContextProvider.jsx` guardan el token en el estado y exponen `handleUserLogin` / `handleUserLogout`. El token se guarda en `localStorage` con la key `"cinemapi-token"`, y la expiración se revisa con `jwt-decode`. Los datos del usuario (nombre, email, rol) salen del token o de la respuesta del login. `httpClient` sigue recibiendo el token por `configureHttpClient` para que `api/` no lea `localStorage`. Ante un 401 se cierra la sesión.

## Alternativas descartadas

- Mantener `session.js`: funciona, pero no es lo que enseña la cátedra.
- Redux u otra librería de estado: está prohibido ([[stack]]).

## Consecuencias

Tareas [[AUT-01]] a [[AUT-04]]. Los tests de rutas y login se adaptan.
