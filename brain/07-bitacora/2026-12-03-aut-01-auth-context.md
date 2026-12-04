---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — AUT-01: sesión con AuthContext y jwt-decode

## Qué se hizo

- [[AUT-01]]:
  - `components/services/auth/` tiene `auth.context.jsx` y `AuthContextProvider.jsx`.
  - El token va en `cinemapi-token`, los datos del usuario salen del token con `jwt-decode`, y se mantuvieron el aviso de sesión vencida y el cierre en otra pestaña.
  - Se instaló `jwt-decode` 4.0 (confirmado por Thiago).
- [[AUT-04]] se hizo en el mismo PR: los 8 archivos que leían `session.js` pasaron al contexto, y se borraron `session.js` y `useSession.js`.
- Tests:
  - 7 nuevos: 6 del provider y uno de login exitoso;
  - `ProtectedRoute` y `Login` ahora usan el provider y `fakeToken()`.
- Probado contra la API real: login, F5, logout en dos pestañas, cambio de nombre, token inválido, vuelta a la película y registro.
- [[GEN-05]] pasó a `hecha` (se mergeó en el PR #21).

## Decisiones

- Ninguna nueva. Thiago eligió tres cosas, que quedaron anotadas en [[AUT-01]]:
  - el alcance: los consumidores pasan al contexto en este mismo PR;
  - guardar solo el token: el nombre cambiado vuelve al del token con F5, hasta el próximo login;
  - instalar `jwt-decode`.

## Notas afectadas

- [[glosario]] (Sesión), [[frontend]] (se sacó la fila de `session.js`), [[stack]] (`jwt-decode` instalado), [[testing-frontend]] (77 tests, el provider y `fakeToken`), [[REV-07]] (lista de archivos) y `frontend/README.md`.

## Pendientes

- Sigue en el plan de [[FIN]]: [[PAG-07]].
