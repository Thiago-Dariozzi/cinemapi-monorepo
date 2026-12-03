---
id: CIE-05
titulo: "Deploy del front en Azure Static Web App"
epica: CIE
tipo: feature
estado: bloqueada
depende_de: [BCK-13]
orden: 61
archivos: [".github/workflows/", "frontend/"]
actualizado: 2026-12-01
---

# CIE-05 — Deploy del front en Azure Static Web App

Épica: [[CIE]]

## Descripción

Según [[0028-deploy-en-azure]], el front se publica en Azure Static Web App, apuntando a la API publicada en [[BCK-13]].

## Criterios de aceptación

- [ ] P-18 respondida (suscripción de Azure).
- [ ] Workflow que publica `frontend/` desde `main`, con `VITE_API_URL` de la API publicada. Desde [[CIE-01]] es obligatoria: sin ella la app falla al cargar.
- [ ] Las rutas de react-router funcionan al recargar (configuración de rutas de la Static Web App).
- [ ] CORS del back permite la URL publicada.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `.github/workflows/`
- `frontend/`

## Reglas

- [[0028-deploy-en-azure]]
- [[catedra-backend]] §11

## Depende de

- [[BCK-13]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-18 y por [[BCK-13]].
- PR:
