---
name: tarea
description: Toma una tarea del backlog de CinemAPI con todo su contexto. Carga la nota de la tarea, el estado de sus dependencias, visión, glosario, cómo trabajar y cada nota de brain/ que cita (ADR, cátedra, arquitectura) y la lista de notas leídas para el PR. Usar siempre antes de empezar o retomar una tarea (por ejemplo "arrancá con GEN-03"), o invocar con /tarea <ID>.
argument-hint: "<ID>  (ej. GEN-03)"
---

# /tarea

Tarea: `$ARGUMENTS`

El hook `SessionStart` ya cargó lo esencial del vault (orden de lectura, prioridad de fuentes, decisiones, preguntas abiertas y tareas activas). Esta skill carga el resto: lo específico de la tarea más visión, glosario y cómo trabajar, sin depender de seguir los links a mano (ADR-0024).

## 1. Cargar el contexto

Desde la raíz del repo:

```bash
node .claude/skills/tarea/contexto.mjs <ID>
```

La salida es corta: el estado de cada dependencia, la lista "Notas leídas" y la ruta de un archivo con el contexto completo. **Leé ese archivo entero con la herramienta de lectura**, de la primera a la última línea: tiene la nota de la tarea, visión, glosario, cómo trabajar, cada nota de `brain/` que la tarea enlaza y las notas de arquitectura y de la cátedra según los archivos que toca. Si la herramienta dice que es muy largo, leelo en partes con `offset` hasta el final.

## 2. Antes de tocar código

- Si la salida dice **ATENCIÓN** (una dependencia no está `hecha`), avisá y esperá la respuesta.
- Si algo que necesitás está marcado `[A DEFINIR]` en `preguntas-abiertas`, preguntá: no se inventa.
- Si lo que se pide choca con un ADR aceptado, avisá nombrando el ADR.
- Si la tarea toca datos del back, verificá los campos en `contrato-api` y en `backend/Application/DTOs`.
- Para escribir código, cargá también la skill del área: `react-catedra` y `testing-react` en el front; `dotnet-csharp`, `clean-architecture`, `efcore-data` y `testing-dotnet` en el back.

## 3. Arrancar

Seguí `brain/como-trabajar.md`: rama `<id>-<descripcion>` desde `dev` actualizado (preguntá antes de crearla si la sesión tiene otra rama asignada), `estado: en curso` y la fecha de hoy en la nota.

## 4. Al abrir el PR

Copiá la lista **"Notas leídas"** de la salida en la sección del mismo nombre del PR y en "Cómo revisar" de la tarea. Sumá cualquier otra nota o archivo de referencia que hayas leído por tu cuenta.
