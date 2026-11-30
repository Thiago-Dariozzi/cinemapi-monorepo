---
tipo: preguntas
descripcion: Todo lo que está [A DEFINIR]. La IA no completa estos valores con supuestos; pregunta.
actualizado: 2026-11-30
---

# Preguntas abiertas

Mientras una pregunta esté abierta, **no se inventa un valor**: se deja configurable o se pregunta. Cuando se responde, la respuesta se convierte en un ADR (si es una decisión) o se pasa a la nota que corresponda, y la fila se tacha acá con la fecha.

| # | Pregunta | Afecta a | Mientras tanto |
|---|---|---|---|
| P-01 | ¿La contraseña exige un número? La cátedra dice: "más de 7 caracteres, con al menos una mayúscula y una minúscula (algunos apuntes también piden un número)" | [[0020-contrasena-segura-en-back-y-front]], [[AUT-05]] | Se implementa ≥ 8 + mayúscula + minúscula. El número queda detrás de una constante y se decide antes de cerrar AUT-05 |
| P-02 | ¿Hay apuntes del profesor de backend? ¿La cátedra acepta .NET en lugar de Spring Boot? | [[catedra-backend]], [[BCK-01]] | Se mantiene .NET (ya entregado) |
| P-03 | ¿En qué idioma van los comentarios del **back**? En el front, el profe pidió sacar los comentarios en español | [[backend]] | No se borran en masa los comentarios del back |
| P-04 | CI del back: los tests de integración necesitan SQL Server LocalDB (Windows). ¿Se corren en un runner Windows o solo los unitarios? | [[FND-04]] | Los tests de integración se corren en la máquina de cada uno |
| P-05 | ¿El profe pide `ThemeContext` + `ToggleTheme` (modo claro / oscuro)? | [[AUT-06]] | Tarea opcional, no se hace hasta confirmarlo |
| P-06 | ¿Qué pantallas mínimas tiene que tener la app móvil? La cátedra usa pestañas (Listado / Mis libros / Perfil en Book Champions) | [[MOB-02]] | Propuesta: Cartelera, Mis entradas y Perfil |
| P-07 | Deploy: ¿dónde y cuándo? El programa lo menciona en la unidad 5 | — | No hay deploy |
| P-08 | ¿Los commits hechos con ayuda de la IA llevan como autor a quien estaba trabajando? (Sin coautoría ya está decidido en [[0003-commits-sin-coautoria-de-llms]]) | [[como-trabajar]] | El autor es la identidad de git configurada en la máquina donde se hace el commit |
| P-09 | ¿Cuándo se archivan `CinemAPI` y `CinemAPIFront`, y cuándo se invita a Juan al monorepo? | [[FND-05]] | Después de la exposición de Juan; los repos viejos no se tocan |
