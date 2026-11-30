---
tipo: adr
id: "0001"
estado: aceptada
area: proceso
fecha: 2026-11-30
reemplaza:
reemplazada_por:
actualizado: 2026-11-30
---

# ADR-0001 — Monorepo con backend, frontend, mobile y brain

## Contexto

Hasta la entrega final (27/10/2026) el back vivía en `Thiago-Dariozzi/CinemAPI` y el front en `Thiago-Dariozzi/CinemAPIFront`, con la app móvil (`CinemapiPhone/`) metida dentro del front. Cada repo describía al otro con rutas `../CinemAPI`, había dos planes de entrega y tres auditorías, y la IA no tenía una sola fuente de verdad. Los cambios de contrato obligaban a coordinar dos repos.

## Decisión

Se trabaja en un monorepo privado (`Thiago-Dariozzi/cinemapi-monorepo`) con `backend/`, `frontend/`, `mobile/` y `brain/`. El historial de `main` de los repos originales se conserva completo con `git filter-repo` (`git log` y `git blame` siguen funcionando por archivo). Los repos originales no se tocan y, cuando el equipo lo decida, se archivan (no se borran) como registro de lo entregado.

## Alternativas descartadas

- Seguir con dos repos: mantiene la duplicación de contexto y los cambios de contrato en dos PR.
- Convertir `CinemAPI` en el monorepo: cambia la estructura de un repo que los profesores ya conocen.
- `git subtree add` sin reescribir: el historial viejo queda con las rutas de la raíz y `git log -- backend/...` no lo muestra.

## Consecuencias

Un cambio de contrato es un solo PR. La IA ve el back y el front a la vez. Lo que Juan cambie en los repos viejos hay que traerlo a mano (ver [[FND-05]]). Las ramas que no estaban en `main` (`claude/beautiful-cray-4d4b9b` y `revert-1-juan-feature` del front) quedan solo en el repo viejo.
