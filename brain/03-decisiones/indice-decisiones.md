---
tipo: indice
descripcion: Tabla de todos los ADR con su estado. Lo aceptado es vinculante y no se reabre sin pedido explícito.
actualizado: 2026-12-03
---

# Índice de decisiones

- Los ADR con `estado: aceptada` **son vinculantes**. Si una tarea choca con uno, se avisa nombrando el ADR antes de seguir.
- Un ADR no se edita para cambiarlo: se crea uno nuevo que lo reemplaza ([[como-trabajar]]).
- Siguiente número libre: **0032**.
- Las fechas anteriores a 2026-11-30 corresponden a decisiones que ya estaban vigentes en la entrega y se registraron como ADR al armar el vault.

| ADR | Decisión | Área | Estado | Fecha |
|---|---|---|---|---|
| [[0001-monorepo-backend-frontend-mobile\|0001]] | Monorepo con backend, frontend, mobile y brain | proceso | aceptada | 2026-11-30 |
| [[0002-brain-como-fuente-de-verdad\|0002]] | brain/ como fuente de verdad (segundo cerebro) | proceso | aceptada | 2026-11-30 |
| [[0003-commits-sin-coautoria-de-llms\|0003]] | Commits y PR sin coautoría de LLMs | proceso | aceptada | 2026-11-30 |
| [[0004-ramas-main-y-dev\|0004]] | Ramas: main estable, dev de trabajo diario | proceso | aceptada | 2026-11-30 |
| [[0005-backend-services-repositories-controllers\|0005]] | Back: Services + Repositories + Controllers, sin librerías de arquitectura | stack | aceptada | 2026-10-26 |
| [[0006-autenticacion-jwt-propio-y-roles\|0006]] | JWT propio y roles SuperAdmin / Admin / Client | stack | aceptada | 2026-10-26 |
| [[0007-baja-logica-con-isactive\|0007]] | Baja lógica con IsActive en todas las entidades | producto | aceptada | 2026-10-26 |
| [[0008-errores-como-problemdetails\|0008]] | Errores de la API como ProblemDetails | stack | reemplazada por 0029 | 2026-12-02 |
| [[0009-reglas-de-compra\|0009]] | Reglas de compra y cancelación | producto | aceptada | 2026-10-27 |
| [[0010-front-capa-api-separada\|0010]] | Front: capa api/ separada de los componentes | stack | aceptada | 2026-10-26 |
| [[0011-front-componentes-genericos\|0011]] | Front: genéricos EntityForm / EntityCard / EntityGrid | stack | aceptada | 2026-10-26 |
| [[0012-front-sin-estilos-inline-ni-comentarios-en-espanol\|0012]] | Front: sin estilos inline ni comentarios en español | proceso | aceptada | 2026-10-26 |
| [[0013-la-catedra-gana-sobre-decisiones-previas\|0013]] | Si la cátedra choca con una decisión vieja del proyecto, gana la cátedra | proceso | aceptada | 2026-11-30 |
| [[0014-front-auth-con-context-y-jwt-decode\|0014]] | Front: autenticación con AuthContext y jwt-decode | stack | aceptada | 2026-11-30 |
| [[0015-front-notificaciones-toastify-y-confirm-modal\|0015]] | Front: react-toastify y ConfirmModal (sin window.confirm) | stack | aceptada | 2026-11-30 |
| [[0016-front-ui-con-react-bootstrap\|0016]] | Front: UI con react-bootstrap y react-bootstrap-icons | stack | aceptada | 2026-11-30 |
| [[0017-front-un-componente-por-carpeta-camelcase\|0017]] | Front: un componente por carpeta camelCase | stack | aceptada | 2026-11-30 |
| [[0018-front-sin-lazy-ni-error-boundary-de-clase\|0018]] | Front: sin React.lazy ni error boundary de clase | stack | aceptada | 2026-11-30 |
| [[0019-front-services-async-await\|0019]] | Front: funciones de api con async/await y throw | stack | aceptada | 2026-11-30 |
| [[0020-contrasena-segura-en-back-y-front\|0020]] | Contraseña segura validada en back y front | producto | aceptada | 2026-11-30 |
| [[0021-mobile-react-navigation\|0021]] | Mobile: React Navigation, sin Expo Router ni TypeScript | stack | aceptada | 2026-11-30 |
| [[0022-guia-de-revision-en-cada-pr\|0022]] | Guía de revisión paso a paso en cada PR | proceso | reemplazada por 0023 | 2026-11-30 |
| [[0023-revision-liviana-con-verificacion-automatica\|0023]] | Revisión liviana: lo mecánico lo verifican quien abre el PR y el CI | proceso | aceptada | 2026-11-30 |
| [[0024-contexto-de-sesion-con-hook-y-skill-tarea\|0024]] | Contexto de sesión garantizado: hook SessionStart y skill /tarea | proceso | aceptada | 2026-12-01 |
| [[0025-back-que-se-toma-de-la-catedra\|0025]] | Back: qué se toma de la cátedra de backend y qué no | stack | aceptada | 2026-12-01 |
| [[0026-back-comentarios-puntuales-en-ingles\|0026]] | Back: comentarios solo puntuales y en inglés | proceso | aceptada | 2026-12-01 |
| [[0027-front-tema-oscuro-fijo-con-bootstrap\|0027]] | Front: tema oscuro fijo con Bootstrap, sin ThemeContext | stack | aceptada | 2026-12-01 |
| [[0028-deploy-en-azure\|0028]] | Deploy en Azure, como la cátedra | infra | aceptada | 2026-12-01 |
| [[0029-errores-con-resultados-y-problem\|0029]] | Errores: el servicio devuelve un resultado y el controller responde con Problem | stack | aceptada | 2026-12-02 |
| [[0030-back-seguridad-en-infrastructure\|0030]] | Back: toda la seguridad en Infrastructure/Security | stack | aceptada | 2026-12-03 |
| [[0031-api-externa-tmdb-con-polly\|0031]] | API externa: TMDB con IHttpClientFactory y Polly | stack | aceptada | 2026-12-03 |
