---
tipo: sesion
actualizado: 2026-12-04
---

# 2026-12-04 — AUT-03: AuthContainer, Login y Register

## Qué se hizo

- [[AUT-03]]: `AuthContainer` (una `Card` de react-bootstrap centrada, con la marca e ícono de `react-bootstrap-icons`) recibe `children`, como la cátedra (§8). `Login` y `Register` pasan a `components/auth/login/` y `components/auth/register/`, sin emoji en el título.
- `EntityForm` suma la prop `plain` para no armar su propia `Card` cuando va adentro de otra.
- 7 tests nuevos (118 en total), entre ellos el primer test de `Register`. Probado con Playwright contra la API.

## Decisiones

- Ninguna nueva. `plain` es una extensión del genérico, como pide [[0011-front-componentes-genericos]].

## Notas afectadas

- [[AUT-03]], [[testing-frontend]], [[pantallas-por-rol]], [[REV-07]], [[FIN]].

## Pendientes

- Mergear después de #37 ([[AUT-02]]).
- Sigue [[AUT-05]].
