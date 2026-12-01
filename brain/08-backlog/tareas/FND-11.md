---
id: FND-11
titulo: "Registrar las respuestas a las preguntas abiertas del 2026-12-01"
epica: FND
tipo: docs
estado: en revision
depende_de: [BCK-01]
orden: 62
archivos: ["brain/"]
actualizado: 2026-12-01
---

# FND-11 — Registrar las respuestas a las preguntas abiertas del 2026-12-01

Épica: [[FND]]

## Descripción

Thiago respondió P-01, P-03, P-05 a P-17. Las respuestas pasan al vault: ADR donde hay una decisión, notas y tareas desbloqueadas o descartadas.

## Criterios de aceptación

- [x] ADR 0025 a 0028 e [[indice-decisiones]].
- [x] [[preguntas-abiertas]] con las respuestas tachadas, la propuesta de P-17 y la nueva P-18.
- [x] Tareas: BCK-07, BCK-09, AUT-05, MOB-02 y FND-05 desbloqueadas; BCK-05, BCK-06, BCK-08, BCK-10, BCK-11 y AUT-06 descartadas; nuevas [[BCK-14]], [[GEN-06]], [[CIE-05]].
- [x] [[backend]], [[mobile]], [[frontend]] y [[como-trabajar]] actualizadas.

## Archivos

- `brain/`

## Reglas

- [[como-trabajar]]
- [[0002-brain-como-fuente-de-verdad]]

## Depende de

- [[BCK-01]]

## Cómo revisar

**Notas leídas:** las del hook (orden de lectura, [[indice-decisiones]], [[preguntas-abiertas]]), [[0020-contrasena-segura-en-back-y-front]], las tareas afectadas, las épicas, [[backend]], [[frontend]], [[mobile]] y [[como-trabajar]].

**Ya verificado:** sin links rotos; hook en 4.984 caracteres; deprecación de `Microsoft.Extensions.Http.Polly` vista en NuGet; commit con autor Thiago (noreply). **No verificado:** no hay código.

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | [[0025-back-que-se-toma-de-la-catedra]] | Leer la tabla | Cada respuesta de P-10 a P-16 como la dio Thiago |
| 2 | [[preguntas-abiertas]] | Mirar P-17 y P-18 | Son las únicas nuevas abiertas |

Mirar: [[como-trabajar]] (autor de los commits) y [[BCK-09]] (alcance).

## Notas

- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/13
