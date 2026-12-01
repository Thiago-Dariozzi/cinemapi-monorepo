---
tipo: preguntas
descripcion: Todo lo que está [A DEFINIR]. La IA no completa estos valores con supuestos; pregunta.
actualizado: 2026-12-01
---

# Preguntas abiertas

Mientras una pregunta esté abierta, **no se inventa un valor**: se deja configurable o se pregunta. Cuando se responde, la respuesta se convierte en un ADR (si es una decisión) o se pasa a la nota que corresponda, y la fila se tacha acá con la fecha.

| # | Pregunta | Afecta a | Mientras tanto |
|---|---|---|---|
| P-01 | ¿La contraseña exige un número? La cátedra dice: "más de 7 caracteres, con al menos una mayúscula y una minúscula (algunos apuntes también piden un número)" | [[0020-contrasena-segura-en-back-y-front]], [[AUT-05]] | Se implementa ≥ 8 + mayúscula + minúscula. El número queda detrás de una constante y se decide antes de cerrar AUT-05 |
| ~~P-02~~ | ~~Apuntes de backend y .NET~~ **Resuelta el 2026-12-01**: los apuntes están en [[catedra-backend]] y la cátedra usa .NET 10 con SQL Server. La auditoría es [[BCK-01]] | — | — |
| P-03 | ¿En qué idioma van los comentarios del **back**? En el front, el profe pidió sacar los comentarios en español | [[backend]] | No se borran en masa los comentarios del back |
| ~~P-04~~ | ~~CI del back con LocalDB~~ **Resuelta el 2026-11-30**: corren todos los tests en `windows-latest`, y el workflow crea la instancia `MSSQLLocalDB` ([[FND-04]]) | — | — |
| P-05 | ¿El profe pide `ThemeContext` + `ToggleTheme` (modo claro / oscuro)? | [[AUT-06]] | Tarea opcional, no se hace hasta confirmarlo |
| P-06 | ¿Qué pantallas mínimas tiene que tener la app móvil? La cátedra usa pestañas (Listado / Mis libros / Perfil en Book Champions) | [[MOB-02]] | Propuesta: Cartelera, Mis entradas y Perfil |
| P-07 | Deploy: ¿dónde y cuándo? El programa lo menciona en la unidad 5 | — | No hay deploy |
| P-08 | ¿Los commits hechos con ayuda de la IA llevan como autor a quien estaba trabajando? (Sin coautoría ya está decidido en [[0003-commits-sin-coautoria-de-llms]]) | [[como-trabajar]] | El autor es la identidad de git configurada en la máquina donde se hace el commit |
| P-09 | ¿Cuándo se archivan `CinemAPI` y `CinemAPIFront`, y cuándo se invita a Juan al monorepo? | [[FND-05]] | Después de la exposición de Juan; los repos viejos no se tocan |
| P-10 | ¿Contraseñas con BCrypt, como la cátedra (§8), o se sigue con `PasswordHasher` (PBKDF2)? | [[0006-autenticacion-jwt-propio-y-roles]], [[BCK-05]] | **Recomendación: mantener `PasswordHasher`.** Es lo que documenta Microsoft y cambiarlo obliga a migrar los hashes guardados |
| P-11 | ¿Servicios de aplicación sin interfaz, como la cátedra (§6)? | [[0005-backend-services-repositories-controllers]], [[BCK-06]] | **Recomendación: mantener las interfaces.** La cátedra (§3) ya pide interfaces cuando la implementación usa infraestructura, y permiten los fakes de los tests |
| P-12 | ¿Inyección con campos `private readonly _x`, como la cátedra (§4), en lugar de constructores primarios? | [[backend]], [[BCK-07]] | **Recomendación: adoptar la cátedra.** No cambia comportamiento y es lo que el profesor ve al corregir |
| P-13 | ¿`IBaseRepository<T>` con `Get<TId>`, `Update` y `Delete`, como la cátedra (§7)? | [[0005-backend-services-repositories-controllers]], [[0007-baja-logica-con-isactive]], [[BCK-08]] | **Recomendación: mantener.** Los Ids son `Guid`, borrar es baja lógica y editar se hace sobre la entidad trackeada |
| P-14 | ¿Autenticación con la estructura de la cátedra (§8): `AuthenticationService` en Infrastructure, sección `AuthenticationService`, ruta `api/Authentication/login`, token de 1 h? | [[0006-autenticacion-jwt-propio-y-roles]], [[BCK-09]] | **Recomendación: adoptar a medias.** Mover la generación del token a Infrastructure (como pide §3), sin cambiar la ruta ni la duración, que son contrato con el front |
| P-15 | ¿Tests con FluentAssertions, Moq y EF InMemory, como la cátedra (§10)? | [[testing-backend]], [[BCK-10]] | **Recomendación: mantener fakes y LocalDB.** Microsoft desaconseja fuertemente InMemory ([[dotnet-oficial]]). FluentAssertions y Moq, solo si el profesor los pide |
| P-16 | ¿DTOs en `Application/Models/Requests` y `Responses`, como la cátedra (§6)? | [[backend]], [[BCK-11]] | **Recomendación: mantener `Application/DTOs`.** Es solo el nombre de la carpeta y el cambio toca todos los DTO y sus namespaces |
| P-17 | ¿El trabajo tiene que consumir una API externa (la cátedra enseña `IHttpClientFactory` y Polly, §9)? | [[BCK-12]] | **Preguntar al profesor.** CinemAPI no consume ninguna; no se agrega sin un caso de uso real |
