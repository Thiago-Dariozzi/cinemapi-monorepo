---
tipo: sesion
actualizado: 2026-12-01
---

# 2026-12-01 — FND-10: contexto de sesión garantizado

## Qué se hizo

- Thiago preguntó qué garantiza que Claude Code lea el contexto. Respuesta: solo `CLAUDE.md` → `AGENTS.md` se carga siempre; el resto dependía de seguir la instrucción, y en la sesión anterior no se leyeron completos visión, glosario ni preguntas abiertas.
- [[FND-10]]: hook `SessionStart` que carga esas notas en cada sesión, skill `/tarea <ID>` con un script que arma el contexto de la tarea, y sección "Notas leídas" en el PR.
- Al reanudarse la sesión sobre la rama, el hook corrió pero Claude Code solo metió en el contexto una vista previa de 2 KB de los 21 KB que imprimía. Se achicó a menos de 9.000 caracteres y visión, glosario y cómo trabajar pasaron a `/tarea`, que los escribe en un archivo que se lee entero.
- Se armó la guía para Juan (documento de Claude Docs fuera del repo) y Claude quedó siguiendo el PR #9 para arreglar fallos de CI o comentarios.

## Decisiones

- [[0024-contexto-de-sesion-con-hook-y-skill-tarea]].

## Notas afectadas

- [[FND-10]], [[FND]], [[backlog]], [[indice-decisiones]], [[como-trabajar]], [[como-revisar]], [[segundo-cerebro]], `AGENTS.md`, la plantilla de tarea y la sección "Cómo revisar" de las tareas pendientes.

## Pendientes

- Probar el hook en una sesión nueva (ver "Cómo revisar" de [[FND-10]]).
- Documentar en el repo cómo se levanta el back en la nube (SQL Server 2025, migraciones, API con secretos al azar): hoy solo está en el script del entorno `cinemapi-monorepo`.
- Un `/crear-pr` como el de VeladaPass.
