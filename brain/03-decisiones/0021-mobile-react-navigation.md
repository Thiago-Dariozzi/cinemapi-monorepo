---
tipo: adr
id: "0021"
estado: aceptada
area: stack
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0021 — Mobile: React Navigation, sin Expo Router ni TypeScript

## Contexto

El `AGENTS.md` que generó Expo en `mobile/` indicaba Expo Router y TypeScript. La cátedra enseña React Navigation con bottom tabs y JavaScript ([[catedra-frontend]] §10).

## Decisión

La navegación es `@react-navigation/native` + `@react-navigation/bottom-tabs`, con las pantallas en `screens/`. Todo en JavaScript.

## Alternativas descartadas

- Expo Router: no es lo que enseña la cátedra.

## Consecuencias

`mobile/AGENTS.md` se reemplaza por un puntero al vault. Ver [[mobile]] y las tareas [[MOB-01]] y [[MOB-02]].
