---
id: MOB-02
titulo: "Pantallas y pestañas con React Navigation"
epica: MOB
tipo: feature
estado: hecha
depende_de: [MOB-01]
orden: 42
archivos: ["mobile/"]
actualizado: 2026-12-09
---

# MOB-02 — Pantallas y pestañas con React Navigation

Épica: [[MOB]]

## Descripción

Pasar a `screens/` + bottom tabs, como en la versión mobile de Book Champions ([[0021-mobile-react-navigation]]).

## Criterios de aceptación

- [x] P-06 resuelta: **Cartelera, Mis entradas y Perfil**, en pestañas como el ejemplo de la cátedra.
- [x] `@react-navigation/native` + `@react-navigation/bottom-tabs` con `npx expo install`; `createBottomTabNavigator` fuera del componente; íconos con Ionicons.
- [x] Listas con `FlatList`; tarjetas con `react-native-paper`.
- [x] Probado en Expo Go. Thiago la probó el 2026-12-09 en su iPhone con Expo Go (SDK 58, [[MOB-03]]) contra la API publicada en Azure: login, pestañas, cartelera, "Mis entradas", perfil, cerrar sesión, el SuperAdmin sin "Mis entradas" y el error de contraseña.

## Archivos

- `mobile/App.js`, `package.json` y `package-lock.json`
- `mobile/screens/` (`BillboardScreen.js`, `MyPurchasesScreen.js`; `ProfileScreen.js` ocupa la pestaña)
- `mobile/components/` (`MovieItem.js`, `PurchaseItem.js`, `ListState.js`)
- `mobile/api/movieApi.js` y `purchaseApi.js`, `mobile/hooks/useApiList.js`, `mobile/utils/format.js`

## Reglas

- [[catedra-frontend]] §10
- [[0021-mobile-react-navigation]]

## Depende de

- [[MOB-01]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/MOB-02.md` y `brain/08-backlog/tareas/MOB-01.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/03-decisiones/0021-mobile-react-navigation.md`
- `brain/05-catedra/catedra-frontend.md` (§10 y §11, Book Champions mobile)
- `brain/como-revisar.md`
- `brain/04-arquitectura/mobile.md`
- `brain/04-arquitectura/stack.md`
- `brain/04-arquitectura/contrato-api.md` (`MovieResponse` y `PurchaseResponse`, verificados además con la API local)
- `frontend/src/utils/money.js` y `seats.js` (para formatear igual que la web)
- Cargadas por el hook SessionStart: `brain/README.md` (orden de lectura y prioridad), `indice-decisiones` y `preguntas-abiertas`.

### Ya verificado

- Paquetes instalados con `EXPO_OFFLINE=1 npx expo install` (api.expo.dev está bloqueado desde la sesión; el modo offline usa la tabla de versiones del SDK 57).
- `npx expo export --platform android` arma el bundle sin errores.
- La app renderizada con React Native Web (dependencias web instaladas con `--no-save`, sin tocar `package.json`), en un viewport de celular con Playwright, contra la API local:
  - el cliente demo ve las pestañas Cartelera, Mis entradas y Perfil, con sus íconos;
  - Cartelera lista las 24 primeras películas en cartelera (Card con título, duración y sinopsis);
  - Mis entradas lista sus 5 compras con fecha, sala, butacas ("E8, E9, E10"), total ("$ 21,02") y estado ("Confirmada" / "Cancelada");
  - Perfil muestra "Hola, Cliente Demo" y "Cerrar sesión" vuelve al login;
  - el admin demo ve solo Cartelera y Perfil.
  - Los afiches salen en gris porque picsum.photos está bloqueado desde la sesión; son los únicos errores de la consola.
- No verificado: la app en Expo Go o en un emulador (gestos, "tirar para recargar", carga real de los afiches). Lo prueba Thiago.

### Revisión rápida

Para probar:

1. Con `mobile/.env.local` apuntando a la IP de la computadora y el back con `--urls http://0.0.0.0:5288`, abrir la app en Expo Go e ingresar como `cliente@cinemapi.com`: aparecen las pestañas Cartelera, Mis entradas y Perfil.
2. En Cartelera se ven las películas con su afiche; en Mis entradas, las compras con butacas, total y estado.
3. Cerrar sesión e ingresar como `admin@cinemapi.com`: no aparece "Mis entradas".

Para mirar:

1. `mobile/App.js`
2. `mobile/screens/MyPurchasesScreen.js`
3. `mobile/hooks/useApiList.js`

## Notas

- "Mis entradas" solo aparece para el rol `Client`: `GET /api/purchase/mine` es solo para clientes y el staff recibiría un 403. La web hace lo mismo con su menú.
- La Cartelera muestra la lista sin filtros ni ficha de la película, y no se compra desde la app: la consigna pide el caso de uso más simple ([[FIN]]).
- La sesión sigue en memoria ([[MOB-01]]); guardarla necesitaría `expo-secure-store` o AsyncStorage, que no están en el stack.
- `npx expo install` intenta consultar api.expo.dev, bloqueado en la sesión en la nube: se usó `EXPO_OFFLINE=1`. Quedó anotado en [[mobile]].
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/27
