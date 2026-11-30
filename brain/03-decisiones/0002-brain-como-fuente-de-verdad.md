---
tipo: adr
id: "0002"
estado: aceptada
area: proceso
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0002 — brain/ como fuente de verdad (segundo cerebro)

## Contexto

Las instrucciones para la IA estaban en `CLAUDE.md` largos, skills y documentos que se contradecían entre sí y con la cátedra (por ejemplo, el `CLAUDE.md` del front prohibía Context, que la cátedra enseña). Las sesiones nuevas dependían del historial de chats.

## Decisión

El contexto vive en `brain/`, un vault de Obsidian con el modelo de VeladaPass. Los agentes entran siempre por `AGENTS.md` (`CLAUDE.md` solo tiene `@AGENTS.md`), que los manda a `brain/README.md` y a un orden de lectura fijo. Los documentos viejos quedan en `brain/_fuentes/` como solo lectura: si contradicen una nota, vale la nota.

## Alternativas descartadas

- Mejorar los `CLAUDE.md` existentes: la información seguiría repartida en tres lugares.
- Una wiki externa: la IA no la lee desde el repo y no se versiona con el código.

## Consecuencias

Cada tarea se cierra actualizando el vault en el mismo PR que el código. Los `CLAUDE.md` de las subcarpetas solo apuntan al vault. Ver [[segundo-cerebro]].
