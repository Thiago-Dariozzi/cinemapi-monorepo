---
tipo: sesion
actualizado: 2026-12-09
---

# 2026-12-09 — Prueba en Expo Go y release final

## Qué se hizo

- Thiago probó la app en Expo Go en su iPhone contra la API publicada en Azure y anduvo todo:
  - login y error de contraseña;
  - las tres pestañas del cliente;
  - cartelera con recarga;
  - "Mis entradas" con la compra hecha en la web;
  - perfil y cerrar sesión;
  - el SuperAdmin sin "Mis entradas".
- Hubo dos obstáculos antes:
  - Expo Go de la App Store era para el SDK 58 y la app estaba en el 57: se resolvió con [[MOB-03]].
  - Expo Go del SDK 58 pide iniciar sesión con una cuenta de Expo, la misma en el celular y en la compu (`npx expo login`). Quedó anotado en [[mobile]], en el `README.md` y en [[guia-de-defensa]].
- Se tildó "Probado en Expo Go" en [[MOB-01]], [[MOB-02]] y [[MOB-03]] (que pasa a `hecha`), y el criterio del mobile en [[FIN-06]].
- Thiago agregó el app setting `TZ=America/Argentina/Buenos_Aires` en `cinemapi-api`, anotado en [[deploy]]. Con [[FIN-07]], la API usa la hora del servidor también para rechazar funciones en el pasado.
- Release final `dev` → `main` (#66, [[FIN-06]]):
  - CI del back y del front en verde;
  - **Deploy backend** (migraciones, publicación y health check) y **Deploy frontend** en verde;
  - quedaron publicados [[FIN-07]] y la guía de defensa.
- [[FIN-06]] pasa a `hecha`.

## Decisiones

- Ninguna.

## Notas afectadas

- [[MOB-01]], [[MOB-02]], [[MOB-03]], [[FIN-06]], [[FIN]], [[mobile]], [[deploy]], [[guia-de-defensa]]; `README.md`.

## Pendientes

- Thiago prueba en la web publicada lo de [[FIN-07]] (la revisión rápida de [[FIN-06]]).
- El ensayo cronometrado ([[FIN-05]]).
