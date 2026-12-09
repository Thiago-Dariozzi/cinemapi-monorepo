---
id: MOB-03
titulo: "Pasar la app a Expo SDK 58 para Expo Go en iPhone"
epica: MOB
tipo: chore
estado: hecha
depende_de: [MOB-02]
orden: 43
archivos: ["mobile/package.json", "mobile/package-lock.json", "mobile/app.json"]
actualizado: 2026-12-09
---

# MOB-03 — Pasar la app a Expo SDK 58 para Expo Go en iPhone

Épica: [[MOB]]

## Descripción

Thiago abrió la app en Expo Go en su iPhone (2026-12-09) y le salió "Project is incompatible with this version of Expo Go": Expo Go de la App Store es para el SDK 58 y la app estaba en el SDK 57. En iPhone no se puede instalar una versión vieja de Expo Go, así que la única forma de probarla en el celular, como pide la cátedra ([[catedra-frontend]] §10), es pasar la app al SDK 58.

No se agregan librerías: se actualizan las que ya estaban a las versiones del SDK 58.

## Criterios de aceptación

- [x] `expo` ~58.1.2 y las demás dependencias en las versiones del SDK 58 (`npx expo install --fix`):
  - `react` 19.3.0;
  - `react-native` 0.88.2;
  - `expo-status-bar` ~58.0.6;
  - `react-native-safe-area-context` ~5.11.1;
  - `react-native-screens` ~4.31.0.
- [x] El bundle de iOS compila (`npx expo export --platform ios`).
- [x] Login, pestañas, cartelera, "Mis entradas" y cerrar sesión siguen funcionando.
- [x] `EXPO_PUBLIC_API_URL` se sigue leyendo de `.env.local`.
- [x] Probado en Expo Go en el iPhone de Thiago (2026-12-09), contra la API publicada. Expo Go del SDK 58 pide iniciar sesión con la misma cuenta de Expo en el celular y en la compu (`npx expo login`).

## Archivos

- `mobile/package.json`, `mobile/package-lock.json`
- `mobile/app.json`: `npx expo install --fix` sumó el plugin `expo-status-bar`.
- `mobile/AGENTS.md`, `brain/04-arquitectura/mobile.md`, `brain/04-arquitectura/stack.md`: versión del SDK.

## Reglas

- [[0021-mobile-react-navigation]]
- [[catedra-frontend]] §10
- [[mobile]] ("Al instalar dependencias")

## Depende de

- [[MOB-02]]

## Cómo revisar

### Notas leídas

- `brain/04-arquitectura/mobile.md`
- `brain/04-arquitectura/stack.md`
- `brain/08-backlog/tareas/MOB-02.md` (cómo se probó la app sin celular)
- `mobile/AGENTS.md`

### Ya verificado

- `EXPO_OFFLINE=1 npx expo install --fix` dejó todas las dependencias en las versiones del SDK 58. api.expo.dev está bloqueado desde la sesión, así que se usó la tabla de versiones que trae el SDK instalado.
- `npx expo export --platform ios`: el bundle compila sin errores.
- La app renderizada con React Native Web, igual que en [[MOB-02]], contra la API local, en un viewport de celular con Playwright. Las dependencias web se instalaron con `--no-save` y `package.json` no cambió. Resultado:
  - el cliente ve 3 pestañas;
  - la cartelera muestra 25 películas;
  - "Mis entradas" muestra 9 compras con su estado;
  - "Cerrar sesión" vuelve al login;
  - el Admin ve 2 pestañas;
  - solo hubo errores de consola por los afiches externos, que el proxy de la sesión bloquea.
- Un export con un `.env.local` de prueba incluye la URL en el bundle: la variable se sigue leyendo de ahí.
- `expo-doctor`: 18 de 20 chequeos bien. Los 2 que fallan necesitan internet hacia exp.host, que la sesión no tiene.
- **No verificado:** en un iPhone real. Lo prueba Thiago.

### Revisión rápida

**Para probar:**

1. En `mobile/`: `npm install` y `npx expo start --clear`, con el `.env.local` apuntando a la API de Azure.
2. Escanear el QR con el iPhone: tiene que abrir sin el aviso de "incompatible". Entrar con un cliente y recorrer las tres pestañas.

**Para mirar:**

- `mobile/package.json`: las versiones nuevas.

## Notas

- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/64
