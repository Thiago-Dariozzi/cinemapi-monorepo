---
tipo: arquitectura
descripcion: Estado y objetivo de mobile/ (Expo + React Native) según la unidad 5 de la cátedra.
actualizado: 2026-12-09
---

# Mobile

Todas las rutas de esta nota son relativas a `mobile/` (antes se llamaba `CinemapiPhone/` y estaba dentro de CinemAPIFront).

## Hoy

- Expo SDK 58, React Native 0.88 y React 19.3. Se pasó del SDK 57 al 58 porque Expo Go de la App Store ya era para el SDK 58 y en iPhone no se puede instalar una versión vieja ([[MOB-03]]).
- Login real desde [[MOB-01]]: `screens/LoginScreen.js` llama a `POST /api/auth/login` con `api/authApi.js`, y `App.js` guarda la respuesta (`{ token, expiresAt, user }`) en un estado. Si sale bien, muestra `screens/ProfileScreen.js` con el nombre, el rol y "Cerrar sesión".
- `api/httpClient.js` es el único lugar con `fetch`, como en la web: pone la URL y el token, y lanza un `Error` con el `detail` (o los `errors`) del ProblemDetails.
- La sesión vive solo en memoria: al cerrar la app hay que volver a ingresar (guardarla necesitaría una librería nueva).
- Desde [[MOB-02]], con sesión, `App.js` muestra `NavigationContainer` + bottom tabs (`createBottomTabNavigator` fuera del componente, íconos Ionicons con `tabBarIcon`) y `PaperProvider`, los dos con tema oscuro:
  - **Cartelera** (`screens/BillboardScreen.js`): `GET /api/movie/active`, `FlatList` de `components/MovieItem.js` (Card de Paper con afiche, título, duración y sinopsis).
  - **Mis entradas** (`screens/MyPurchasesScreen.js`): `GET /api/purchase/mine` con el token, `FlatList` de `components/PurchaseItem.js` (película, fecha y sala, butacas, total y estado). Solo aparece para el rol `Client`, porque el endpoint es solo para clientes.
  - **Perfil** (`screens/ProfileScreen.js`): nombre, rol, email y "Cerrar sesión".
- Las listas usan `hooks/useApiList.js` (carga con `ignore`, error y recarga) y `components/ListState.js` para la carga, el vacío y el error. Se recargan tirando hacia abajo (`onRefresh` de `FlatList`).
- `utils/format.js`: plata, fecha y hora (`Intl` con `es-AR`) y butaca "A5", con la misma lógica que la web.
- Las pantallas que necesitan el token lo reciben por props con la función hija de `Tab.Screen`.

## URL de la API

- Sale de `EXPO_PUBLIC_API_URL`, que Expo carga de `.env.<modo>.local`, `.env.local`, `.env.<modo>` y `.env`, en ese orden de prioridad, y solo se lee como `process.env.EXPO_PUBLIC_API_URL`, sin desestructurar. Se verificó en el código de `@expo/env` 2.4.3 y `babel-preset-expo` 57.0.13, y se volvió a comprobar con el SDK 58 (`@expo/env` 2.6.0, `babel-preset-expo` 58.0.29) exportando el bundle con un `.env.local` de prueba, porque docs.expo.dev no estaba accesible desde la sesión.
- **Expo Go pide una cuenta de Expo** (desde el SDK 58): sin sesión, el celular muestra "You need to be signed in to Expo Go and Expo CLI to open your project". Se crea una cuenta gratis en expo.dev, se corre `npx expo login` en la compu y se inicia sesión en Expo Go con la misma cuenta. Probado por Thiago el 2026-12-09 ([[MOB-03]]).
- En el repo solo está `.env.example`. Cada uno crea `.env.local`, que no se versiona, con la IP de su computadora en la red local, porque en Expo Go `localhost` es el celular. Para el emulador de Android se usa `10.0.2.2`.
- El back tiene que escuchar en la red y no solo en `localhost`: `dotnet run --project WebApi --urls http://0.0.0.0:5288`.
- **Contra la API publicada** (más simple: no hace falta el back local ni la IP): `EXPO_PUBLIC_API_URL=https://cinemapi-api-h2g0cdaxdnazb7dd.brazilsouth-01.azurewebsites.net/api` en `.env.local`, y `npx expo start --clear` para que la lea. El celular solo necesita el mismo Wi-Fi que la compu para bajar la app (o `npx expo start --tunnel`). CORS no aplica a la app nativa. En producción no hay usuarios demo: el cliente se registra en la web ([[deploy]]).
- Si falta la variable, `httpClient.js` falla al cargar con "Falta EXPO_PUBLIC_API_URL…", igual que la web con `VITE_API_URL` ([[CIE-01]]).

## Objetivo ([[catedra-frontend]] §10)

| Tema | Regla |
|---|---|
| Proyecto | Expo con template `blank`, **sin TypeScript** |
| Prueba | Expo Go en el celular propio (lo que recomienda la cátedra) o un emulador de Android Studio |
| Componentes | `View` y `Text` (no hay `div` ni `p`); todo texto va dentro de `<Text>` |
| Estilos | `StyleSheet.create({...})`, nada inline. `Button` no acepta `style`: se envuelve en un `View` |
| Eventos | `TextInput` usa `onChangeText` y `Button` usa `onPress` |
| Listas | `FlatList` (`data`, `renderItem`, `keyExtractor`). `ScrollView` solo para contenido acotado |
| Interacción | `Pressable` con `android_ripple`, no `Touchable*` |
| Navegación | **React Navigation** (`@react-navigation/native` + `@react-navigation/bottom-tabs`), con `createBottomTabNavigator` **fuera** del componente e íconos con `tabBarIcon` (Ionicons). **No** Expo Router ([[0021-mobile-react-navigation]]) |
| UI | `react-native-paper` (Card, TextInput) e íconos de `@expo/vector-icons` |
| Estructura | `screens/` para las pantallas, componentes separados como en la web |
| Pantallas | Tres pestañas: **Cartelera**, **Mis entradas** y **Perfil**, como el ejemplo de la cátedra (P-06, decidido el 2026-12-01; hecho en [[MOB-02]]) |
| API | La URL va por configuración, no escrita en el código. El login real usa `POST /api/auth/login` ([[contrato-api]]) |

## Al instalar dependencias

Usar `npx expo install <paquete>` (resuelve versiones compatibles con el SDK). Sin acceso a api.expo.dev (por ejemplo, en la sesión en la nube), `EXPO_OFFLINE=1 npx expo install ...` usa la tabla de versiones que trae el SDK instalado. Expo cambia mucho entre versiones: antes de usar una API, revisar la documentación de la versión instalada (`https://docs.expo.dev/versions/v58.0.0/`) en lugar de confiar en la memoria.
