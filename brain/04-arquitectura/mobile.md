---
tipo: arquitectura
descripcion: Estado y objetivo de mobile/ (Expo + React Native) según la unidad 5 de la cátedra.
actualizado: 2026-11-30
---

# Mobile

Todas las rutas de esta nota son relativas a `mobile/` (antes se llamaba `CinemapiPhone/` y estaba dentro de CinemAPIFront).

## Hoy

- Expo SDK 57, React Native 0.86 y React 19.2.
- Todo está en un solo `App.js`: una pantalla de login y una de bienvenida.
- **El login es falso:** hace `GET /api/user/email/{email}`, un endpoint que **ya no existe** en el back, y no verifica la contraseña. Además, la URL `http://10.0.2.2:5000` está escrita a mano en el código ([[MOB-01]]).
- Usa `export default function App()` en lugar de una arrow function.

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
| Pantallas | Tres pestañas: **Cartelera**, **Mis entradas** y **Perfil**, como el ejemplo de la cátedra (P-06, decidido el 2026-12-01; [[MOB-02]]) |
| API | La URL va por configuración, no escrita en el código. El login real usa `POST /api/auth/login` ([[contrato-api]]) |

## Al instalar dependencias

Usar `npx expo install <paquete>` (resuelve versiones compatibles con el SDK). Expo cambia mucho entre versiones: antes de usar una API, revisar la documentación de la versión instalada (`https://docs.expo.dev/versions/v57.0.0/`) en lugar de confiar en la memoria.
