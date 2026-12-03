---
id: MOB-01
titulo: "Login real en la app móvil"
epica: MOB
tipo: fix
estado: pendiente
depende_de: [FND-03]
orden: 41
archivos: ["mobile/App.js", "mobile/AGENTS.md"]
actualizado: 2026-11-30
---

# MOB-01 — Login real en la app móvil

Épica: [[MOB]]

## Descripción

El login de hoy usa un endpoint que ya no existe (`/api/user/email/{email}`) y **no verifica la contraseña**; la URL está escrita a mano en el código y el componente usa `function` ([[mobile]]).

## Criterios de aceptación

- [ ] `POST /api/auth/login` con email y contraseña; los errores de la API (`detail`) se muestran.
- [ ] URL por configuración (`EXPO_PUBLIC_API_URL` en `.env`, verificado en la documentación de Expo SDK 57).
- [ ] Arrow functions; estilos con `StyleSheet.create`; sin comentarios en español.
- [ ] Probado en Expo Go contra el back local.

## Archivos

- `mobile/App.js`
- `mobile/AGENTS.md`

## Reglas

- [[catedra-frontend]] §10
- [[contrato-api]]

## Depende de

- [[FND-03]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
