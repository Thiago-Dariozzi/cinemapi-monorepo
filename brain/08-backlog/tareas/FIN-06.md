---
id: FIN-06
titulo: "release: entrega final (dev → main) y verificación del deploy"
epica: FIN
tipo: chore
estado: en curso
depende_de: [FIN-02, FIN-03, FIN-04]
orden: 68
archivos: [".github/workflows/", "README.md"]
actualizado: 2026-12-09
---

# FIN-06 — release: entrega final (dev → main) y verificación del deploy

Épica: [[FIN]]

## Descripción

Cerrar la entrega: pasar `dev` a `main` con un PR `release: entrega final` ([[0004-ramas-main-y-dev]]) y verificar que la web (cliente y servidor) y el mobile funcionan publicados.

## Criterios de aceptación

- [ ] CI en verde en `dev`.
- [ ] PR `release: entrega final` a `main`, anotado en la bitácora.
- [x] Front y back publicados en Azure desde `main` ([[BCK-13]], [[CIE-05]]); URLs en el `README.md`. Publicados el 2026-12-05 con los releases #58 y #60; falta volver a publicar con el release final.
- [x] App mobile probada en Expo Go contra la API publicada: Thiago, 2026-12-09, en su iPhone ([[MOB-03]]).

## Archivos

- `.github/workflows/`
- `README.md`

## Reglas

- [[0004-ramas-main-y-dev]]
- [[0028-deploy-en-azure]]

## Depende de

- [[FIN-02]]
- [[FIN-03]]
- [[FIN-04]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
