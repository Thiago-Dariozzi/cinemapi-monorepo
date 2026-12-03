---
tipo: indice
descripcion: Backlog del proyecto en épicas y tareas. El estado vive solo en el frontmatter de cada tarea.
actualizado: 2026-11-30
---

# Backlog

74 tareas en 11 épicas. Salen de la revisión del front contra la cátedra (`_fuentes/plan-v1-correccion-catedra.md`) y del plan del monorepo (`_fuentes/plan-v2-monorepo-brain.md`). **FND bloquea al resto.**

Cómo se toma, se hace y se cierra una tarea: [[como-trabajar]]. Estados: `pendiente` → `en curso` → `en revision` → `hecha`, más `bloqueada`.

| Épica | Nombre | Tareas |
|---|---|---|
| [[FND]] | Fundaciones | 11 |
| [[BAS]] | Base de la cátedra (front) | 5 |
| [[AUT]] | Autenticación | 5 |
| [[GEN]] | Componentes genéricos con react-bootstrap | 6 |
| [[ENT]] | Entidades del staff | 6 |
| [[PAG]] | Páginas y layouts | 7 |
| [[CIE]] | Cierre del front | 5 |
| [[BCK]] | Backend vs cátedra | 9 |
| [[MOB]] | Mobile | 2 |
| [[FIN]] | Entrega final | 6 |
| [[REV]] | Revisión archivo por archivo (después de la entrega) | 12 |

## Orden sugerido

**Desde el 2026-12-02 manda el plan de la épica [[FIN]] (entrega final).** El orden de abajo es el original del backlog de corrección.

1. **FND**: lo que queda (validar el vault, [[FND-06]]; cerrar los repos viejos, [[FND-05]]).
2. **BAS-01** → BAS-02, BAS-03, BAS-04 y BAS-05 (se pueden repartir entre los dos).
3. **AUT-01** → AUT-02 y AUT-04; **GEN-01** → GEN-02, GEN-03 y GEN-04; **GEN-05**.
4. **AUT-03** (necesita GEN-02); **ENT-01** (la referencia) → ENT-02 a ENT-05 en paralelo → **ENT-06**.
5. **PAG** (en paralelo, respetando las dependencias) → **CIE**.
6. **MOB** se puede hacer en paralelo desde el principio (no depende del front web).

## Progreso (con el plugin Dataview)

```dataview
TABLE titulo, epica, estado, depende_de
FROM "08-backlog/tareas"
SORT orden ASC
```

Sin Obsidian:

```bash
grep -l "estado: en curso" brain/08-backlog/tareas/*.md
grep -L "estado: hecha" brain/08-backlog/tareas/*.md
```
