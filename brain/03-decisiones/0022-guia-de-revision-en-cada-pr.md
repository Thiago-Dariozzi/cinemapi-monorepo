---
tipo: adr
id: "0022"
estado: reemplazada
area: proceso
fecha: 2026-11-30
reemplaza:
reemplazada_por: "0023"
actualizado: 2026-11-30
---

# ADR-0022 — Guía de revisión paso a paso en cada PR

## Contexto

Las tareas se cierran con un PR a `dev` ([[0004-ramas-main-y-dev]]). Muchas las implementa la IA, y quien revisa (Thiago o Juan) no siempre sabe qué tocó, qué probar ni dónde mirar. Sin una guía, la revisión termina siendo un "se ve bien" sin probar nada.

## Decisión

Todo PR lleva, antes de mergearse, una **guía de revisión paso a paso** en la sección "Cómo revisar" de `.github/pull_request_template.md`. Tiene que incluir: rama y comandos, qué preparar, una tabla de prueba a mano (Paso · Dónde · Qué hacer · Qué tendría que pasar), qué mirar en el código, qué no cambió y riesgos. La guía también se copia en "Cómo revisar" de la nota de la tarea.

Si la tarea la hizo la IA, la IA escribe la guía y **se la muestra a la persona en el chat antes del merge**. La otra persona revisa siguiendo [[como-revisar]]. Sin guía o sin revisión, no se mergea.

## Alternativas descartadas

- Revisar solo el diff en GitHub: no prueba la pantalla y depende de que quien revisa conozca el código.
- Un checklist genérico sin pasos específicos de la tarea: no dice qué probar.

## Consecuencias

- Cada PR tarda unos minutos más en abrirse, pero la revisión se puede hacer sin haber hecho la tarea.
- La plantilla de PR solo la muestra GitHub cuando está en la rama por defecto (`main`): hasta el primer `release` de `dev` a `main`, quien abre el PR copia la sección desde `.github/pull_request_template.md` (o la IA la pega en la descripción).
