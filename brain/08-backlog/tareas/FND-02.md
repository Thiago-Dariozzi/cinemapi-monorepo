---
id: FND-02
titulo: "Cargar brain/ (vault de Obsidian)"
epica: FND
tipo: docs
estado: hecha
depende_de: [FND-01]
orden: 2
archivos: ["brain/"]
actualizado: 2026-11-30
---

# FND-02 — Cargar brain/ (vault de Obsidian)

Épica: [[FND]]

## Descripción

Crear el vault con el modelo de VeladaPass: producto, dominio, decisiones (ADR), arquitectura, cátedra, preguntas abiertas, bitácora y backlog ([[0002-brain-como-fuente-de-verdad]]).

## Criterios de aceptación

- [x] `brain/README.md` con el orden de lectura y [[como-trabajar]].
- [x] Notas de producto, dominio y arquitectura verificadas contra el código.
- [x] [[catedra-frontend]] como copia literal, más [[react-oficial]] con links.
- [x] 21 ADR + [[indice-decisiones]].
- [x] Backlog con épicas y tareas; documentos viejos en `_fuentes/`.

## Archivos

- `brain/`

## Reglas

- [[0002-brain-como-fuente-de-verdad]]
- [[segundo-cerebro]]

## Depende de

- [[FND-01]]

## Notas

- PR:
