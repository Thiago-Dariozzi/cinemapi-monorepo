---
tipo: epica
id: FIN
descripcion: "Entrega final"
actualizado: 2026-12-03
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

## Plan de la entrega (en este orden)

La fecha de la defensa es P-19. Prioridad: primero lo que puede desaprobar (código de más y malas prácticas), después lo que pide la etapa final, y al final lo demás.

| # | Qué | Tareas | Por qué |
|---|---|---|---|
| 1 | Código de más que marcaron los profes | [[FIN-01]], [[FIN-02]], [[FIN-03]], [[FIN-04]] | Es lo que desaprueba |
| 2 | Malas prácticas ya detectadas en el front | [[GEN-05]] (fallos silenciosos), [[AUT-01]] (sesión con Context), [[PAG-07]] (clase), [[BAS-05]] (regex duplicada), [[CIE-01]] (URL por defecto) | Mismo criterio |
| 3 | App nativa, caso de uso más simple | [[MOB-01]], [[MOB-02]] | Lo pide la etapa final |
| 4 | API de terceros (TMDB, P-17) | [[BCK-12]] | Lo pidió Thiago |
| 5 | Deploy (depende de la suscripción, P-18) | [[BCK-13]], [[CIE-05]] | Lo pide la etapa final. Thiago decidió dejarlo para casi el final (2026-12-03); conviene sacar antes la cuenta de Azure, que puede tardar |
| 6 | Release y defensa | [[FIN-06]], [[FIN-05]] | Cierre |
| 7 | Si sobra tiempo | GEN-04, ENT, PAG, AUT-02 a AUT-05, BCK-07, BCK-14, BCK-02 a BCK-04, GEN-06 | Alineación con la cátedra |

Después de la entrega: revisión archivo por archivo ([[REV]]).

```dataview
TABLE titulo, estado, depende_de
FROM "08-backlog/tareas"
WHERE epica = "FIN"
SORT orden ASC
```
