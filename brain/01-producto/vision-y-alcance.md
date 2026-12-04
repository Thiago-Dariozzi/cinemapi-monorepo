---
tipo: producto
descripcion: Qué es CinemAPI, para quién es, qué entra y qué no.
actualizado: 2026-12-04
---

# Visión y alcance

## Qué es

Un sistema de gestión para **un** complejo de cines. Tiene tres partes:

| Parte | Carpeta | Qué hace |
|---|---|---|
| API REST | `backend/` | Reglas de negocio, persistencia, autenticación JWT y autorización por rol |
| Web | `frontend/` | Cartelera pública, compra de entradas, área del cliente y panel del staff |
| Mobile | `mobile/` | App Expo para el celular. Hoy solo tiene una pantalla de login que **no es real** (ver [[mobile]]) |

## Contexto académico

- Materia: **Proyecto de Laboratorio**, Tecnicatura Universitaria en Programación, Universidad Austral (sede Rosario), 2026.
- Profesor de frontend: Gabriel Golzman. Sus apuntes están en [[catedra-frontend]] y **mandan** sobre el front y el mobile ([[0013-la-catedra-gana-sobre-decisiones-previas]]).
- Equipo: Thiago Dariozzi y Juan Villa.
- La **entrega final fue el 27/10/2026** y se hizo con los repos `Thiago-Dariozzi/CinemAPI` y `Thiago-Dariozzi/CinemAPIFront`. Esos repos quedan como registro de lo entregado. El trabajo nuevo se hace en este monorepo ([[0001-monorepo-backend-frontend-mobile]]).

## Qué entra (ya funciona en la versión entregada)

- **Cartelera pública:** filtros por día y género, y ficha de cada película con sus horarios y las butacas libres.
- **Compra de entradas:** mapa de butacas (hasta 10 por compra), cargo por servicio, cancelación hasta 2 h antes y "Mis entradas" ([[reglas-de-compra]]).
- **Staff:** ABM de películas, géneros, salas y funciones; ventas con filtros y cancelación; reportes de ventas y de ocupación; clientes.
- **SuperAdmin:** administradores y cargos por servicio.
- **Cuenta:** registro, login, perfil y cambio de contraseña.

## Qué se está haciendo ahora

Corregir el front (y el mobile) para que siga la forma en que enseña la cátedra, sin perder funcionalidad. El plan está en [[backlog]] y los hallazgos que lo originaron, en `_fuentes/plan-v1-correccion-catedra.md`.

Para la defensa, además, se publica en Azure: la API en App Service con Azure SQL, desde `main`, con la suscripción Azure for Students de Thiago ([[0028-deploy-en-azure]], [[deploy]], [[BCK-13]]), y el front en una Static Web App ([[CIE-05]]).

## Qué no entra (por ahora)

- Pagos reales: la compra se confirma sin cobrar.
- Varios complejos de cine o varias zonas horarias: la hora es la local del cine ([[reglas-de-catalogo]]).
- Refresh token: el JWT vence a las 8 h y hay que volver a ingresar.
