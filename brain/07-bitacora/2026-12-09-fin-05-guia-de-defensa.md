---
tipo: sesion
actualizado: 2026-12-09
---

# 2026-12-09 — FIN-05: guía de defensa

## Qué se hizo

- Nota nueva [[guia-de-defensa]]:
  - qué preparar el día anterior;
  - el guion de la demo en 11 pasos, con qué usuario y qué decir;
  - preguntas probables por tema (capas, errores, JWT y roles, reglas de compra, EF y migraciones, TMDB, React, React Native, deploy, tests);
  - las preguntas de "código de más";
  - la lista del ensayo.
- Cada respuesta cita el archivo o el test donde se ve, verificado en `dev`.
- Se tomó lo que sigue valiendo de la guía vieja de octubre (`_fuentes/backend-defensa.md`). Lo que cambió después ([[FIN-02]], [[FIN-03]], [[FIN-01]]) se escribió de nuevo.

## Decisiones

- Ninguna.

## Notas afectadas

- [[FIN-05]], [[FIN]], [[README]].

## Pendientes

- **Zona horaria del App Service:** las reglas "la función ya empezó" y "cancelar hasta 2 h antes" usan la hora local del servidor (`CinemaClock`). Si el App Service Linux está en UTC, en producción las funciones que empiezan dentro de las próximas 3 horas figuran como ya empezadas. Hay que probarlo y, si hace falta, sumar el app setting `TZ=America/Argentina/Buenos_Aires` en `cinemapi-api`. Está en la guía, en "Antes de la defensa".
- Cargar los datos de la demo en producción (no hay seeder en Azure).
- El ensayo cronometrado ([[FIN-05]]) y la release final ([[FIN-06]]).
