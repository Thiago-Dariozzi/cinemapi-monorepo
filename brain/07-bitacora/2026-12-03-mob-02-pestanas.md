---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — MOB-02: pestañas con React Navigation

## Qué se hizo

- [[MOB-02]]: la app móvil pasa a bottom tabs (Cartelera, Mis entradas y Perfil) con React Navigation, íconos Ionicons y tarjetas de `react-native-paper`, como Book Champions mobile ([[catedra-frontend]] §10 y §11).
- Cartelera (`GET /api/movie/active`) y Mis entradas (`GET /api/purchase/mine`) usan `FlatList` con carga, vacío, error y "tirar para recargar". Mis entradas solo aparece para clientes.
- Paquetes instalados con `EXPO_OFFLINE=1 npx expo install`, porque api.expo.dev está bloqueado en la sesión en la nube.
- Verificado con `npx expo export --platform android` y con Playwright sobre React Native Web contra la API local. **No** se probó en Expo Go.
- [[MOB-01]] pasa a `hecha` (PR #26 mergeado).

## Decisiones

- Ninguna nueva: [[0021-mobile-react-navigation]] ya preveía los paquetes.

## Notas afectadas

- [[MOB-02]], [[MOB-01]], [[mobile]], [[stack]]

## Pendientes

- Probar MOB-01 y MOB-02 en Expo Go (Thiago).
