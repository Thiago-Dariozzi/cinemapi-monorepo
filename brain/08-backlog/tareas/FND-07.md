---
id: FND-07
titulo: "Guía de revisión paso a paso en cada PR"
epica: FND
tipo: docs
estado: hecha
depende_de: [FND-03]
orden: 43
archivos: [".github/pull_request_template.md", "brain/como-revisar.md", "brain/como-trabajar.md", "AGENTS.md", "brain/_plantillas/tarea.md"]
actualizado: 2026-11-30
---

# FND-07 — Guía de revisión paso a paso en cada PR

Épica: [[FND]]

## Descripción

Pedido de Thiago (2026-11-30): cada vez que se termina una tarea y se abre el PR, antes de mergear tiene que haber un paso a paso simple de qué revisar y cómo, escrito en el repo para que lo vean Thiago y Juan ([[0022-guia-de-revision-en-cada-pr]]).

## Criterios de aceptación

- [x] `.github/pull_request_template.md` con la sección obligatoria "Cómo revisar (paso a paso)".
- [x] [[como-revisar]] con el procedimiento general (bajar la rama, comandos, prueba a mano, código, aprobar) y qué tiene que traer cada guía, con un ejemplo.
- [x] Regla en `AGENTS.md` y en [[como-trabajar]]: la IA muestra la guía en el chat antes del merge.
- [x] Sección "Cómo revisar" en la plantilla de tarea y en las tareas pendientes.
- [x] ADR-0022 + [[indice-decisiones]].
- [x] Revisado por Thiago siguiendo la guía de este mismo PR (mergeado el 2026-11-30).

## Archivos

- `.github/pull_request_template.md`
- `brain/como-revisar.md`
- `brain/como-trabajar.md`, `AGENTS.md`, `README.md`, `brain/README.md`
- `brain/_plantillas/tarea.md`, `brain/08-backlog/tareas/*.md`
- `brain/03-decisiones/0022-guia-de-revision-en-cada-pr.md`

## Reglas

- [[0004-ramas-main-y-dev]]
- [[0022-guia-de-revision-en-cada-pr]]

## Depende de

- [[FND-03]]

## Cómo revisar

1. **Bajar la rama:** `git fetch origin` y `git switch fnd-07-guia-de-revision`. Solo cambia documentación: no hace falta correr comandos ni levantar la app.
2. **Prueba (leyendo):**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `.github/pull_request_template.md` | Leer la sección "Cómo revisar (paso a paso)" | Se entiende qué completar sin explicación extra |
| 2 | `brain/como-revisar.md` | Seguir los 9 pasos imaginando un PR de ejemplo | Cada paso dice qué hacer y con qué comando o botón de GitHub |
| 3 | `AGENTS.md`, regla 13 | Leerla | Dice que la IA muestra la guía en el chat antes del merge |
| 4 | `brain/como-trabajar.md`, pasos 6 a 8 | Leerlos | Abrir el PR con la guía → revisar → cerrar |
| 5 | `brain/08-backlog/tareas/BAS-01.md` | Buscar "## Cómo revisar" | La sección existe, vacía, para completar al cerrar |

3. **Qué no cambió:** nada de código (`backend/`, `frontend/` y `mobile/` quedan igual).
4. **Riesgos:** ninguno en la app. La plantilla de PR recién la muestra GitHub cuando llega a `main`.

## Notas

- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/1
