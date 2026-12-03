---
tipo: preguntas
descripcion: Todo lo que está [A DEFINIR]. La IA no completa estos valores con supuestos; pregunta.
actualizado: 2026-12-01
---

# Preguntas abiertas

Mientras una pregunta esté abierta, **no se inventa un valor**: se deja configurable o se pregunta. Cuando se responde, la respuesta se convierte en un ADR (si es una decisión) o se pasa a la nota que corresponda, y la fila se tacha acá con la fecha.

| # | Pregunta | Afecta a | Mientras tanto |
|---|---|---|---|
| ~~P-01~~ | ~~La contraseña exige un número~~ **Resuelta el 2026-12-01**: no exige número; 8 a 100 caracteres con mayúscula y minúscula ([[0020-contrasena-segura-en-back-y-front]], [[AUT-05]]) | — | — |
| ~~P-02~~ | ~~Apuntes de backend y .NET~~ **Resuelta el 2026-12-01**: los apuntes están en [[catedra-backend]] y la cátedra usa .NET 10 con SQL Server. La auditoría es [[BCK-01]] | — | — |
| ~~P-03~~ | ~~Idioma de los comentarios del back~~ **Resuelta el 2026-12-01**: solo comentarios puntuales, en inglés ([[0026-back-comentarios-puntuales-en-ingles]], [[BCK-14]]) | — | — |
| ~~P-04~~ | ~~CI del back con LocalDB~~ **Resuelta el 2026-11-30**: corren todos los tests en `windows-latest`, y el workflow crea la instancia `MSSQLLocalDB` ([[FND-04]]) | — | — |
| ~~P-05~~ | ~~ThemeContext + ToggleTheme~~ **Resuelta el 2026-12-01**: el profesor no lo pide; tema oscuro fijo de Bootstrap en toda la app ([[0027-front-tema-oscuro-fijo-con-bootstrap]], [[GEN-06]]) | — | — |
| ~~P-06~~ | ~~Pantallas del mobile~~ **Resuelta el 2026-12-01**: Cartelera, Mis entradas y Perfil, en pestañas como el ejemplo de la cátedra ([[MOB-02]]) | — | — |
| ~~P-07~~ | ~~Deploy~~ **Resuelta el 2026-12-01**: en Azure, como la cátedra ([[0028-deploy-en-azure]], [[BCK-13]], [[CIE-05]]). La suscripción es P-18 | — | — |
| ~~P-08~~ | ~~Autor de los commits hechos con IA~~ **Resuelta el 2026-12-01**: el autor es quien trabaja (Thiago o Juan), también en las sesiones de Claude en la nube ([[como-trabajar]]) | — | — |
| ~~P-09~~ | ~~Repos viejos e invitación a Juan~~ **Resuelta el 2026-12-01**: la exposición de Juan es el 2026-12-01 a las 20 h; después se hace [[FND-05]] | — | — |
| ~~P-10~~ | ~~Contraseñas con BCrypt~~ **Resuelta el 2026-12-01**: se mantiene `PasswordHasher` ([[0025-back-que-se-toma-de-la-catedra]]) | — | — |
| ~~P-11~~ | ~~Servicios sin interfaz~~ **Resuelta el 2026-12-01**: se mantienen las interfaces ([[0025-back-que-se-toma-de-la-catedra]]) | — | — |
| ~~P-12~~ | ~~Inyección con campos `_x`~~ **Resuelta el 2026-12-01**: se adopta la cátedra ([[0025-back-que-se-toma-de-la-catedra]], [[BCK-07]]) | — | — |
| ~~P-13~~ | ~~`IBaseRepository` de la cátedra~~ **Resuelta el 2026-12-01**: se mantiene el actual ([[0025-back-que-se-toma-de-la-catedra]]) | — | — |
| ~~P-14~~ | ~~Estructura de la autenticación~~ **Resuelta el 2026-12-01**: se adopta a medias, el token se genera en Infrastructure; ruta, sección `Jwt` y 8 h se mantienen ([[0025-back-que-se-toma-de-la-catedra]], [[BCK-09]]) | — | — |
| ~~P-15~~ | ~~FluentAssertions, Moq y EF InMemory~~ **Resuelta el 2026-12-01**: se mantienen los fakes y LocalDB ([[0025-back-que-se-toma-de-la-catedra]]) | — | — |
| ~~P-16~~ | ~~DTOs en `Application/Models`~~ **Resuelta el 2026-12-01**: se mantiene `Application/DTOs` ([[0025-back-que-se-toma-de-la-catedra]]) | — | — |
| P-17 | ¿Qué API externa se consume? Thiago pidió una recomendación (la cátedra enseña `IHttpClientFactory` + resiliencia, §9) | [[BCK-12]] | **Propuesta de Claude: TMDB (The Movie Database)**, gratuita para uso no comercial y fácil de usar. En el alta de película, buscar por título y precargar sinopsis, duración, estreno y póster. Necesita una cuenta de TMDB y su token. Falta que Thiago confirme |
| P-18 | ¿Con qué suscripción de Azure se publica (por ejemplo, Azure for Students) y quién la administra? | [[0028-deploy-en-azure]], [[BCK-13]], [[CIE-05]] | El workflow se puede preparar, pero el deploy espera la suscripción |
| P-19 | ¿Qué día exacto es la defensa de la entrega final (Thiago) y el recuperatorio de Juan? | [[FIN]], [[FND-05]] | Se planifica para unos 15 días desde el 2026-12-01 |
