---
tipo: sesion
actualizado: 2026-11-30
---

# 2026-11-30 — Monorepo, brain y backlog de corrección

## Qué se hizo

- Se revisó el front archivo por archivo contra los apuntes de la cátedra ([[catedra-frontend]]). Se encontraron 12 hallazgos graves (G1–G12, en `_fuentes/plan-v1-correccion-catedra.md`). Los principales: la sesión sin Context, la falta de toasts y los fallos silenciosos, un class component, `window.confirm`, el CSS propio en lugar de react-bootstrap y el login falso del mobile.
- Se armó el monorepo privado `Thiago-Dariozzi/cinemapi-monorepo` con el historial de `CinemAPI` y `CinemAPIFront` (incluido `CinemapiPhone`, que pasa a `mobile/`) ([[FND-01]]). Los repos viejos no se tocaron.
- Se cargó el vault `brain/` con el modelo de VeladaPass ([[FND-02]]) y se unificó el contexto para la IA ([[FND-03]]).
- `main` quedó con la estructura base y se creó `dev` para el trabajo diario ([[0004-ramas-main-y-dev]]).
- [[FND-07]]: guía de revisión paso a paso obligatoria en cada PR (plantilla `.github/pull_request_template.md` + [[como-revisar]]). PR #1, mergeado a `dev`.
- [[BAS-01]]: `StrictMode` y `BrowserRouter` en `main.jsx`, `App.jsx` solo con rutas, `react-router` v7 en lugar de `react-router-dom`, `index.html` en español. PR #2, mergeado a `dev`.
- BAS-02: `react-toastify` 11, `ToastContainer` en la raíz y `components/ui/notifications.js`. PR #3, abierto a `dev`.
- FND-08: revisión liviana (ADR-0023, reemplaza a la 0022). Quien abre el PR y el CI verifican lo mecánico; quien revisa hace una revisión rápida de unos 5 minutos. Pedido de Thiago, que no quería repetir todo a mano.
- [[FND-04]]: CI con GitHub Actions. Frontend en ubuntu; Backend en windows-latest con LocalDB. Primera corrida: Frontend ✓ (29 tests) y Backend ✓ (352/352 tests, incluida la integración). Con eso se cierra la verificación del back pendiente de [[FND-01]] y se resuelve P-04.

## Decisiones

- ADR 0001–0004 (proceso), 0005–0012 (lo que ya estaba vigente, registrado como ADR), 0013–0021 (corrección según la cátedra), 0022 (guía de revisión en cada PR, reemplazada) y 0023 (revisión liviana, en el PR de FND-08). Ver [[indice-decisiones]].
- Se instaló `react-router` **7.18.7** y no la 8.x: un cambio de versión mayor necesita su propio ADR ([[stack]]).
- En BAS-01, los 14 archivos donde solo cambió la línea del import conservan su estilo (comillas simples); se normalizan en la tarea que los migre.

## Notas afectadas

- Todo el vault (creado en esta sesión). Después: [[como-trabajar]], [[como-revisar]], [[stack]], [[frontend]] (sacada la fila de `BrowserRouter` de "Hoy → Objetivo").

## Pendientes (para la próxima sesión)

- **PR**: #3 (BAS-02) y #4 (FND-08) mergeados; #5 (FND-04) abierto, con el CI en verde. Después del merge, FND-04 pasa a `estado: hecha` en la rama siguiente. Si se cambia de sesión, la nueva tiene que volver a seguir el PR.
- **GitHub (lo hace Thiago):** cambiar la rama por defecto a `main` (Settings → General) y borrar las ramas `fnd-01-monorepo` y `fnd-07-guia-de-revision`. Recomendado: proteger `main` para que solo acepte PR. Hasta que `main` sea la rama por defecto, GitHub no muestra la plantilla de PR sola.
- **Tests del back**: resuelto con el CI ([[FND-04]]); ya no hace falta Remote Control para eso. Lo único que la IA en la nube no puede hacer es probar la app contra el back real: eso queda en la revisión rápida.
- **Juan**: tiene una exposición con los repos viejos, que no se tocan hasta después. Después, invitarlo al monorepo como colaborador ([[FND-05]], P-09).
- **Preguntas abiertas** que frenan tareas: P-01 (¿la contraseña exige un número?) → [[AUT-05]]; P-05 (¿ThemeContext?) → AUT-06 (descartada, ADR-0027); P-06 (pantallas del mobile) → [[MOB-02]]. Resto en [[preguntas-abiertas]].
- **Próximo en el backlog:** [[BAS-03]] (ConfirmModal), [[BAS-04]] (PageNotFound) y [[BAS-05]] (validations). También queda [[FND-06]] (validar el vault).
