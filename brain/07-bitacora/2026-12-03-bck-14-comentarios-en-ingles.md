---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — BCK-14: comentarios del back en inglés

## Qué se hizo

- [[BCK-14]]: se revisaron uno por uno los comentarios de `backend/` (código, tests y configuración), sin tocar las migraciones.
  - Los que repetían el código se borraron.
  - Los que explican un porqué se pasaron al inglés.
  - Antes había 499 líneas de comentario y ahora quedan 460, todas en inglés.
- La skill `dotnet-csharp` suma la regla de los comentarios. Los ejemplos de código de las skills del back también quedan con comentarios en inglés.
- [[BCK-07]] pasó a revisión (PR #31). BCK-14 sale de esa rama.

## Decisiones

- Ninguna nueva: aplica [[0026-back-comentarios-puntuales-en-ingles]].
- `WebApi/WebApi.http` queda en español: es una guía para personas, como el README.

## Notas afectadas

- [[BCK-14]], [[BCK-07]]

## Pendientes

- Mergear #31 (BCK-07) antes que el PR de BCK-14.
- Siguen BCK-02, BCK-03 y BCK-04.
