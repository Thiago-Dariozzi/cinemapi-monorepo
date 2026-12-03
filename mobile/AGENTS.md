# mobile/ — CinemAPI app (Expo + React Native)

Este proyecto vive dentro del monorepo. Las instrucciones están en `../AGENTS.md` y el contexto, en `../brain/`.

Antes de tocar algo acá, leer:

1. `../brain/05-catedra/catedra-frontend.md` §10 (React Native): **mandan los apuntes de la cátedra**.
2. `../brain/04-arquitectura/mobile.md`: estado actual (el login es falso) y objetivo.
3. `../brain/03-decisiones/0021-mobile-react-navigation.md`: **React Navigation con bottom tabs, JavaScript**. Nada de Expo Router ni TypeScript (el `AGENTS.md` que generó Expo los pedía; quedó en `../brain/_fuentes/mobile-agents-md-original.md`).

Reglas de Expo que siguen valiendo:

- Instalar paquetes con `npx expo install <paquete>` (resuelve versiones compatibles con el SDK).
- Expo cambia entre versiones: antes de usar una API, leer la documentación de la versión instalada (`expo` ~57 → https://docs.expo.dev/versions/v57.0.0/) en lugar de confiar en la memoria.
- No crear ni editar `ios/` ni `android/` a mano.

Probar con `npx expo start` y Expo Go en el celular:

1. Copiar `.env.example` a `.env.local` y poner la IP de la computadora en la red local (en Expo Go, `localhost` es el celular).
2. Levantar el back escuchando en la red: `dotnet run --project WebApi --urls http://0.0.0.0:5288` desde `backend/`.
3. `npx expo start` y escanear el QR con Expo Go (el celular y la computadora en la misma red).

Estructura: `screens/` para las pantallas y `api/` para los pedidos (`httpClient.js` es el único lugar con `fetch`).
