---
id: FIN-05
titulo: "Guía de defensa y ensayo de la demo"
epica: FIN
tipo: docs
estado: en curso
depende_de: [FIN-06]
orden: 67
archivos: ["brain/"]
actualizado: 2026-12-09
---

# FIN-05 — Guía de defensa y ensayo de la demo

Épica: [[FIN]]

## Descripción

La defensa es grupal ("demo a cliente") e individual (preguntas sobre la solución, de cualquier parte). Thiago presenta la entrega final con el monorepo.

## Criterios de aceptación

- [x] Guion de la demo: qué se muestra y en qué orden (web publicada, CRUD, compra, reportes, mobile).
- [x] Preguntas probables por tema (capas del back, JWT y roles, ProblemDetails, EF y migraciones, React y la cátedra, React Native, deploy) con la respuesta corta y el archivo donde se ve.
- [ ] Un ensayo cronometrado.

## Archivos

- `brain/01-producto/guia-de-defensa.md` (nueva)
- `brain/README.md`, `brain/08-backlog/epicas/FIN.md`
- `brain/07-bitacora/2026-12-09-fin-05-guia-de-defensa.md`

## Reglas

- [[catedra-frontend]]
- [[catedra-backend]]

## Depende de

- [[FIN-06]]

## Cómo revisar

### Notas leídas

- `brain/08-backlog/tareas/FIN-05.md`
- `brain/01-producto/vision-y-alcance.md`
- `brain/01-producto/glosario.md`
- `brain/como-trabajar.md`
- `brain/como-revisar.md`
- `brain/05-catedra/catedra-frontend.md`
- `brain/05-catedra/catedra-backend.md`
- `brain/05-catedra/consigna-entrega-final.md`
- `brain/05-catedra/devolucion-profesores-2026-12-01.md`
- `brain/_fuentes/backend-defensa.md` (la guía vieja de octubre: solo se tomaron las ideas que siguen valiendo)
- `brain/03-decisiones/0025-back-que-se-toma-de-la-catedra.md`
- `brain/04-arquitectura/backend.md`, `brain/04-arquitectura/deploy.md`

### Ya verificado

- Cada ruta de archivo y cada test que cita la guía se buscó en `dev` (412b4ba): existen con ese nombre. Los links `[[...]]` resuelven a notas que existen.
- Cada respuesta se comparó con el código, no con la guía vieja. Se corrigió lo que esa guía decía y ya no vale: sin `GlobalExceptionHandler` ni excepciones de dominio ([[0029-errores-con-resultados-y-problem]]), seguridad en `Infrastructure/Security` ([[0030-back-seguridad-en-infrastructure]]), sin `React.lazy`.
- No hay código tocado: no aplica la DoD de ninguna carpeta.
- **No verificado:** la zona horaria del App Service. Desde la sesión no se puede ver la configuración de Azure (el proxy bloquea esas URLs); por eso la guía la pone como chequeo del día anterior.
- **No hecho:** el ensayo cronometrado (lo hace Thiago).

### Revisión rápida

**Para probar:**

1. Abrir [[guia-de-defensa]] y leer "Antes de la defensa": ¿falta algún paso para el día?
2. Elegir tres preguntas al azar y abrir el archivo que cita cada una.

**Para mirar:**

- `brain/01-producto/guia-de-defensa.md`

## Notas

- La guía y las preguntas se escribieron antes de [[FIN-06]], como se acordó: no dependen de la release. La tarea queda `en curso` hasta el ensayo, que es el último criterio.
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/62
