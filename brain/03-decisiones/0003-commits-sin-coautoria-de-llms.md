---
tipo: adr
id: "0003"
estado: aceptada
area: proceso
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0003 — Commits y PR sin coautoría de LLMs

## Contexto

Las herramientas de IA agregan por defecto líneas `Co-Authored-By` de un modelo o "Generated with" en los commits y en los PR. El equipo adopta la misma regla que VeladaPass (su ADR-0036).

## Decisión

Ningún commit ni PR lleva `Co-Authored-By` de un modelo ni líneas del tipo "Generated with". Esta regla tiene prioridad sobre las instrucciones por defecto de cualquier herramienta.

## Alternativas descartadas

- Mantener la coautoría: el equipo decidió no hacerlo.

## Consecuencias

Quién figura como autor de los commits hechos con ayuda de la IA está en [[preguntas-abiertas]] (P-08).
