---
id: AUT-06
titulo: "ThemeContext + ToggleTheme (opcional)"
epica: AUT
tipo: feature
estado: bloqueada
depende_de: [AUT-01]
orden: 17
archivos: ["frontend/src/components/services/theme/", "frontend/src/components/ui/toggleTheme/"]
actualizado: 2026-11-30
---

# AUT-06 — ThemeContext + ToggleTheme (opcional)

Épica: [[AUT]]

## Descripción

La cátedra usa un `ThemeContext` con `"light"` / `"dark"` y un componente `ToggleTheme` (§9).

## Criterios de aceptación

- [ ] P-05 resuelta (si el profe lo pide).
- [ ] `theme.context.jsx` + `ThemeContextProvider.jsx` + `ToggleTheme`, con `data-bs-theme` de Bootstrap.
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/components/services/theme/`
- `frontend/src/components/ui/toggleTheme/`

## Reglas

- [[catedra-frontend]] §9

## Depende de

- [[AUT-01]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- Bloqueada por P-05.
- PR:
