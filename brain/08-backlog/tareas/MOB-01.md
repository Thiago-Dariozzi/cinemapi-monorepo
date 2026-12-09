---
id: MOB-01
titulo: "Login real en la app móvil"
epica: MOB
tipo: fix
estado: hecha
depende_de: [FND-03]
orden: 41
archivos: ["mobile/App.js", "mobile/index.js", "mobile/api/", "mobile/screens/", "mobile/.env.example", "mobile/AGENTS.md"]
actualizado: 2026-12-09
---

# MOB-01 — Login real en la app móvil

Épica: [[MOB]]

## Descripción

El login de hoy usa un endpoint que ya no existe (`/api/user/email/{email}`) y **no verifica la contraseña**; la URL está escrita a mano en el código y el componente usa `function` ([[mobile]]).

## Criterios de aceptación

- [x] `POST /api/auth/login` con email y contraseña; los errores de la API (`detail`) se muestran.
- [x] URL por configuración (`EXPO_PUBLIC_API_URL` en `.env.local`). Verificado en el código de Expo SDK 57 y no en la documentación, porque docs.expo.dev no estaba accesible desde la sesión (ver Notas).
- [x] Arrow functions; estilos con `StyleSheet.create`; sin comentarios en español.
- [x] Probado en Expo Go. Thiago la probó el 2026-12-09 en su iPhone con Expo Go (SDK 58, [[MOB-03]]) contra la API publicada en Azure: login, pestañas, cartelera, "Mis entradas", perfil, cerrar sesión, el SuperAdmin sin "Mis entradas" y el error de contraseña.

## Archivos

- `mobile/App.js` e `index.js`
- `mobile/api/httpClient.js` y `authApi.js`
- `mobile/screens/LoginScreen.js` y `ProfileScreen.js`
- `mobile/.env.example`
- `mobile/AGENTS.md`, `README.md` (cómo levantar la app)

## Reglas

- [[catedra-frontend]] §10
- [[contrato-api]]

## Depende de

- [[FND-03]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/MOB-01.md` y `brain/08-backlog/tareas/MOB-02.md` (para no adelantar las pestañas)
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/04-arquitectura/mobile.md`
- `brain/05-catedra/catedra-frontend.md` (§10)
- `brain/04-arquitectura/contrato-api.md`
- `brain/como-revisar.md`
- `brain/04-arquitectura/stack.md`
- `brain/08-backlog/epicas/FIN.md` (orden del plan)
- `mobile/AGENTS.md`
- Código de Expo instalado: `node_modules/@expo/env/build/index.js` y `babel-preset-expo/build/plugins/inline-env-vars.js` (en lugar de docs.expo.dev, bloqueado)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- `npx expo export --platform android` arma el bundle sin errores, con `EXPO_PUBLIC_API_URL` de `.env.local` incluida en el bundle.
- `login()` de `api/authApi.js` contra la API y la base locales (con Node, en una copia con extensiones en los imports):
  - cliente demo con su contraseña: devuelve `{ token, expiresAt, user }` con nombre y rol `Client`;
  - contraseña incorrecta: error "Email o contraseña incorrectos." (401, el `detail` del back);
  - sin servidor: "No se pudo conectar con el servidor";
  - sin `EXPO_PUBLIC_API_URL`: "Falta EXPO_PUBLIC_API_URL: copiá .env.example a .env.local y poné la IP de tu computadora".
- Las mismas pantallas renderizadas con React Native Web (`npx expo export --platform web` con `react-dom`, `react-native-web` y `@expo/metro-runtime` instalados con `--no-save`, sin tocar `package.json`), en un viewport de celular con Playwright, contra la API local:
  - "Iniciar sesión" con los campos vacíos muestra "Completá email y contraseña";
  - con la contraseña incorrecta aparece "Email o contraseña incorrectos." debajo de los campos, y el mensaje se borra al volver a escribir;
  - con la contraseña correcta aparece "Hola, Cliente Demo", el rol "Cliente" y el email;
  - "Cerrar sesión" vuelve al login con los campos vacíos;
  - en la consola solo aparece el 401 esperado del intento fallido.
- No verificado: la app en Expo Go o en un emulador (teclado nativo, `android_ripple`) ni que Expo Go acepte `http://` sin TLS contra la IP local. Lo prueba Thiago.

### Revisión rápida

Para probar:

1. Copiar `mobile/.env.example` a `mobile/.env.local` con la IP de la computadora, levantar el back con `dotnet run --project WebApi --urls http://0.0.0.0:5288` y abrir la app con `npx expo start` y Expo Go.
2. Ingresar con `cliente@cinemapi.com` y una contraseña incorrecta: aparece "Email o contraseña incorrectos." debajo de los campos.
3. Ingresar con la contraseña correcta: aparece "Hola, Cliente Demo" con el rol "Cliente"; "Cerrar sesión" vuelve al login.

Para mirar:

1. `mobile/api/httpClient.js`
2. `mobile/screens/LoginScreen.js`

## Notas

- docs.expo.dev no estaba accesible desde la sesión en la nube (la red del entorno lo bloquea). El criterio pedía verificar `EXPO_PUBLIC_API_URL` en la documentación; se verificó en el código instalado de Expo SDK 57, que es lo que corre: `@expo/env` carga `.env.<modo>.local`, `.env.local`, `.env.<modo>` y `.env`, y `babel-preset-expo` reemplaza solo `process.env.EXPO_PUBLIC_*` escrito así (sin desestructurar).
- En el repo va solo `.env.example`: la URL depende de la IP de cada computadora, así que no hay un valor que sirva para todos. `.env*.local` ya estaba en el `.gitignore` del template.
- `api/httpClient.js` ya queda listo para [[MOB-02]] (acepta `token`), así las pantallas de Cartelera y Mis entradas no repiten el `fetch`.
- Se sacó el link "¿No tenés cuenta? Registrate", que solo mostraba "Próximamente: registro", y los emojis.
- La sesión vive en memoria: al cerrar la app hay que volver a ingresar. Guardarla necesitaría `expo-secure-store` o AsyncStorage, que no están en el stack; si hace falta, se pregunta en [[MOB-02]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/26
