---
tipo: adr
id: "0023"
estado: aceptada
area: proceso
fecha: 2026-11-30
reemplaza: "0022"
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0023 — Revisión liviana: lo mecánico lo verifica quien abre el PR y el CI

## Contexto

Con el [[0022-guia-de-revision-en-cada-pr]], la guía le pedía a quien revisa bajar la rama, correr lint, build y tests, levantar todo y seguir una tabla larga. Para Thiago era demasiado pesado. En VeladaPass, el CI corre las verificaciones y la persona solo hace un chequeo rápido de que funcione y una mirada al código.

## Decisión

- **Quien abre el PR** (persona o IA) corre todo lo mecánico (DoD y prueba en el navegador o contra la API) y lo informa en "Ya verificado", incluido lo que **no** pudo verificar.
- **El CI** ([[FND-04]]) repite las verificaciones en cada push.
- **Quien revisa** hace una revisión rápida:
  - mira que el CI esté en verde;
  - prueba de 1 a 4 pasos en la pantalla o contra la API;
  - mira de 1 a 3 archivos.
- La plantilla de PR (`.github/pull_request_template.md`) tiene las secciones "Ya verificado" y "Revisión rápida". Si la tarea la hizo la IA, la IA muestra la revisión rápida en el chat antes del merge.

## Alternativas descartadas

- Mantener la guía larga del ADR-0022: repite lo que ya corrió quien abrió el PR y desalienta la revisión.
- Mergear sin revisar: nadie prueba contra el back real, que es justo lo que la IA no puede hacer en la nube.

## Consecuencias

- La revisión baja a unos 5 minutos.
- Hasta que exista el CI, "Ya verificado" depende de lo que corrió quien abrió el PR.
- Las tareas ya cerradas (FND-07, BAS-01) conservan su guía larga; las nuevas usan el formato corto.
- Se actualizan [[como-revisar]], [[como-trabajar]], `AGENTS.md`, la plantilla de PR, los revisores y las skills.
