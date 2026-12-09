---
tipo: epica
id: FIN
descripcion: "Entrega final"
actualizado: 2026-12-09
---

# FIN — Entrega final

Lo que falta para la entrega final (app nativa, sistema publicado y todo lo de las etapas 1 a 3 sin errores ni malas prácticas), según la consigna y la devolución de los profesores del 2026-12-01. Desde el 2026-12-01 el único repo que vale es el monorepo.

El estado de cada tarea vive en su propia nota (no se repite acá).

| Tarea | Título |
|---|---|
| [[FIN-01]] | Front: sacar el código de más que marcaron los profes |
| [[FIN-02]] | Back: errores con lo que trae ASP.NET Core |
| [[FIN-03]] | Back: la seguridad en una sola carpeta |
| [[FIN-04]] | Back: sacar el código muerto |
| [[FIN-05]] | Guía de defensa y ensayo de la demo |
| [[FIN-06]] | release: entrega final (dev → main) y verificación del deploy |
| [[FIN-07]] | Mejoras de la prueba en producción: funciones en el pasado y aviso del formulario de películas |

## Plan de la entrega (en este orden)

La defensa de Thiago es el **2026-12-14**. Prioridad: primero lo que puede desaprobar (código de más y malas prácticas), después lo que pide la etapa final, y al final lo demás.

**Plan nuevo (Thiago, 2026-12-03):** antes del deploy se hace todo lo pendiente del front y del back. La **fecha de corte es el 2026-12-10**: ese día empieza el deploy aunque quede algo sin hacer, y lo que quede se anota como pendiente. Así quedan el 11, el 12 y el 13 para deploy, release y ensayo.

Una auditoría del 2026-12-03 revisó cada tarea pendiente contra el código (bitácora [[2026-12-03-auditoria-de-estados]]). Las 28 siguen pendientes. En algunas ya se tildaron criterios cumplidos por otras tareas.

| # | Qué | Tareas | Estado |
|---|---|---|---|
| 1 | Código de más que marcaron los profes | [[FIN-01]], [[FIN-02]], [[FIN-03]], [[FIN-04]] | Hecho |
| 2 | Malas prácticas ya detectadas en el front | [[GEN-05]], [[AUT-01]], [[PAG-07]], [[BAS-05]], [[CIE-01]] | Hecho |
| 3 | App nativa | [[MOB-01]], [[MOB-02]], [[MOB-03]] | Hecho: probada en Expo Go en el iPhone de Thiago contra la API publicada (2026-12-09) |
| 4 | API de terceros (TMDB) | [[BCK-12]] | Hecho |
| 5 | Mala práctica que queda: `window.confirm` al cancelar una compra | [[PAG-04]] | Hecho |
| 6 | Back, tareas cortas | [[BCK-07]], [[BCK-14]], [[BCK-02]], [[BCK-03]], [[BCK-04]] | Hecho |
| 7 | Front, en orden de dependencias | [[GEN-04]], [[AUT-02]], [[AUT-03]], [[AUT-05]], [[ENT-01]] a [[ENT-06]], [[PAG-01]] a [[PAG-06]], [[GEN-06]], [[CIE-02]], [[CIE-03]], [[CIE-04]] | Hecho |
| 8 | Deploy | [[BCK-13]], [[CIE-05]] | Hecho: back y front publicados en Azure el 2026-12-05 (releases #58 y #60, [[deploy]]), y de nuevo con la release final #66 el 2026-12-09. El mobile se probó contra la API publicada el 2026-12-09 |
| 9 | Release y defensa | [[FIN-07]], [[FIN-06]], [[FIN-05]] | Release final publicada el 2026-12-09 (#66). La guía está escrita ([[guia-de-defensa]]); falta el ensayo ([[FIN-05]]) |

Después de la entrega: revisión archivo por archivo ([[REV]]).

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "FIN"
SORT orden ASC
```
