---
tipo: adr
id: "0026"
estado: aceptada
area: proceso
fecha: 2026-12-01
reemplaza:
reemplazada_por:
actualizado: 2026-12-01
---

# ADR-0026 — Back: comentarios solo puntuales y en inglés

## Contexto

En el front el profesor pidió sacar los comentarios en español ([[0012-front-sin-estilos-inline-ni-comentarios-en-espanol]]). En el back había comentarios en español y el idioma estaba [A DEFINIR] (P-03). Thiago decidió (2026-12-01).

## Decisión

En `backend/` se sacan los comentarios innecesarios. Quedan solo los puntuales que explican un **porqué** que el código no muestra (por ejemplo, por qué se usa `IgnoreQueryFilters()` o una transacción), y van **en inglés**. Los mensajes al usuario siguen en español.

## Alternativas descartadas

- Traducir todos los comentarios: la mayoría repite lo que el código ya dice.
- Dejarlos en español: el criterio del front es no tenerlos.

## Consecuencias

Tarea [[BCK-14]]. La regla de [[backend]] ("Comentarios") se actualiza.
