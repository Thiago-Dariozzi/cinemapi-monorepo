---
id: AUT-03
titulo: "AuthContainer + Login y Register"
epica: AUT
tipo: refactor
estado: pendiente
depende_de: [AUT-01, GEN-02]
orden: 14
archivos: ["frontend/src/auth/Login.jsx", "frontend/src/auth/Register.jsx", "frontend/src/auth/Login.test.jsx", "frontend/src/components/auth/authContainer/AuthContainer.jsx"]
actualizado: 2026-11-30
---

# AUT-03 — AuthContainer + Login y Register

Épica: [[AUT]]

## Descripción

Login y Register comparten el layout a través de `AuthContainer` con `children` (§8). Hoy repiten el mismo markup.

## Criterios de aceptación

- [ ] `AuthContainer` (Card de react-bootstrap) recibe `children`.
- [ ] `Login` y `Register` en `components/auth/login/` y `components/auth/register/`; usan `handleUserLogin` del contexto.
- [ ] Los errores de las credenciales se muestran (toast o mensaje en el formulario) y los campos no se borran.
- [ ] Sin emoji en el título (ícono de `react-bootstrap-icons` si hace falta).
- [ ] DoD de `frontend/` en verde (`npm run lint`, `npm run build`, `npm run test`) y la ruta probada a mano ([[como-trabajar]]).

## Archivos

- `frontend/src/auth/Login.jsx`
- `frontend/src/auth/Register.jsx`
- `frontend/src/auth/Login.test.jsx`
- `frontend/src/components/auth/authContainer/AuthContainer.jsx`

## Reglas

- [[catedra-frontend]] §4, §8

## Depende de

- [[AUT-01]]
- [[GEN-02]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
