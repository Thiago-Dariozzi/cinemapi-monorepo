---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — MOB-01: login real en la app móvil

## Qué se hizo

- [[MOB-01]]: la app hace `POST /api/auth/login` y muestra el `detail` del back si falla. La URL sale de `EXPO_PUBLIC_API_URL` (`.env.local`, con `.env.example` en el repo) y, si falta, la app falla al cargar con un mensaje claro.
- `App.js` se dividió en `screens/LoginScreen.js`, `screens/ProfileScreen.js` y `api/` (`httpClient.js` + `authApi.js`), con arrow functions, comillas dobles y `StyleSheet.create`.
- Verificado con `npx expo export --platform android`, llamando a `login()` contra la API local y manejando las pantallas con Playwright como web (React Native Web, instalado con `--no-save`). **No** se probó en Expo Go: queda para Thiago.
- Plan de [[FIN]] reordenado a pedido de Thiago: app nativa → TMDB → deploy → release. El deploy queda para casi el final.
- [[CIE-01]] pasa a `hecha` (PR #25 mergeado).

## Decisiones

- Ninguna nueva. Orden del plan cambiado por Thiago (prioridad 1, pedido del equipo).

## Notas afectadas

- [[MOB-01]], [[mobile]], [[FIN]], [[CIE-01]]

## Pendientes

- Probar en Expo Go (Thiago).
- docs.expo.dev está bloqueado en la red del entorno en la nube; `EXPO_PUBLIC_*` se verificó en el código de Expo instalado.
