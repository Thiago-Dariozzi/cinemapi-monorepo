---
id: MOB-02
titulo: "Pantallas y pestañas con React Navigation"
epica: MOB
tipo: feature
estado: pendiente
depende_de: [MOB-01]
orden: 42
archivos: ["mobile/"]
actualizado: 2026-12-01
---

# MOB-02 — Pantallas y pestañas con React Navigation

Épica: [[MOB]]

## Descripción

Pasar a `screens/` + bottom tabs, como en la versión mobile de Book Champions ([[0021-mobile-react-navigation]]).

## Criterios de aceptación

- [x] P-06 resuelta: **Cartelera, Mis entradas y Perfil**, en pestañas como el ejemplo de la cátedra.
- [ ] `@react-navigation/native` + `@react-navigation/bottom-tabs` con `npx expo install`; `createBottomTabNavigator` fuera del componente; íconos con Ionicons.
- [ ] Listas con `FlatList`; tarjetas con `react-native-paper`.
- [ ] Probado en Expo Go.

## Archivos

- `mobile/`

## Reglas

- [[catedra-frontend]] §10
- [[0021-mobile-react-navigation]]

## Depende de

- [[MOB-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
