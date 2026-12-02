---
id: BCK-14
titulo: "Comentarios del back: solo los puntuales, en inglés"
epica: BCK
tipo: chore
estado: pendiente
depende_de: [BCK-01]
orden: 59
archivos: ["backend/"]
actualizado: 2026-12-01
---

# BCK-14 — Comentarios del back: solo los puntuales, en inglés

Épica: [[BCK]]

## Descripción

Según [[0026-back-comentarios-puntuales-en-ingles]], en `backend/` se sacan los comentarios que repiten lo que el código dice, y los que explican un porqué que el código no muestra quedan en inglés.

## Criterios de aceptación

- [ ] Sin comentarios en español en `backend/` (salvo los mensajes al usuario, que no son comentarios).
- [ ] Los que quedan explican un porqué (por ejemplo `IgnoreQueryFilters()`, transacciones, índices filtrados) y están en inglés.
- [ ] Las migraciones generadas por EF no se tocan.
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/`

## Reglas

- [[0026-back-comentarios-puntuales-en-ingles]]
- [[backend]]

## Depende de

- [[BCK-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Conviene hacerla junto con [[BCK-07]], que toca los mismos archivos.
- PR:
