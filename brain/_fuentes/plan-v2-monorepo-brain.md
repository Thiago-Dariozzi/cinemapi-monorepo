# Plan v2 — Monorepo + `brain/` al estilo VeladaPass

> Borrador. No se tocó ningún repo. Reemplaza las secciones 2 y 3 del plan v1 (`plan-correccion-catedra.md`); los hallazgos G1–G12 de la sección 1 siguen valiendo.

## 0. Punto de partida

| | CinemAPI (back) | CinemAPIFront (front + mobile) |
|---|---|---|
| Stack | .NET 10, Clean Architecture (Domain / Application / Infrastructure / WebApi), EF Core + SQL Server LocalDB, JWT | React 19 + Vite, react-bootstrap; `CinemapiPhone/` (Expo) metido adentro |
| Contexto IA | `CLAUDE.md` (108 líneas), 6 skills, `revisor-backend`, `docs/` (plan-entrega, defensa, auditoría, hallazgos) | `CLAUDE.md`, 4 skills, `revisor-frontend`, `docs/` (auditoría, hallazgos), `CAMBIOS_FRONTEND.md` |
| Ramas | solo `main` | `main` + `claude/quirky-wozniak-f01529` |
| CI | no tiene | no tiene |
| Visibilidad | pública | pública |

La entrega final fue el 27/10/2026, así que lo ya entregado queda en los repos actuales. Hoy el contexto está **duplicado y desparramado**: cada repo describe al otro (`../CinemAPI`, `../CinemAPIFront`), hay dos planes de entrega y tres auditorías. Por eso la IA "alucina": no tiene una única fuente de verdad.

**Hallazgo nuevo (vertical, back + front):** el back solo valida la contraseña por largo (8 a 100 caracteres, `RegisterRequest.cs`). La regla de la cátedra (mayúscula + minúscula + número) hay que ponerla **en las dos capas** [Cát §8: "validá en ambas capas"]. Es justo el tipo de tarea que el monorepo resuelve en un solo PR.

---

## 1. Estructura del monorepo

```
cinemapi-monorepo/               (nombre a definir, ver P1)
├── AGENTS.md                    # instrucciones para cualquier agente: orden de arranque, reglas, mapa del repo
├── CLAUDE.md                    # una sola línea: @AGENTS.md
├── .cursor/rules/brain.mdc      # solo si usan Cursor (P4)
├── README.md                    # para personas: "Antes de trabajar, leé AGENTS.md" + cómo levantar todo
├── .github/workflows/ci.yml     # front: lint+build+test · back: build+test unitarios (LocalDB: ver P6)
├── .claude/
│   ├── settings.json            # permisos unificados (npm/dotnet/git)
│   ├── hooks/format.mjs         # el del back ya formatea C# y JS: queda uno solo
│   ├── agents/                  # revisor-backend, revisor-frontend (leen brain/ primero)
│   └── skills/                  # back: dotnet-csharp, clean-architecture, efcore-data, testing-dotnet, nueva-entidad, auditar-backend
│                                # front: react-catedra (ex react-cineapi), nueva-pantalla-crud, testing-react, auditar-frontend
├── backend/                     # CinemAPI con todo su historial
├── frontend/                    # CinemAPIFront con su historial (sin CinemapiPhone)
├── mobile/                      # CinemapiPhone con su historial
└── brain/                       # vault de Obsidian = fuente de verdad
    ├── .obsidian/               # config mínima versionada
    ├── README.md                # qué es, orden de lectura, mapa
    ├── como-trabajar.md         # elegir → leer → marcar → implementar → verificar → cerrar
    ├── 00-inbox/
    ├── 01-producto/             # vision-y-alcance, glosario (ES → nombre en código), actores-y-roles, pantallas-por-rol
    ├── 02-dominio/              # entidades-y-estados, reglas-de-compra, reglas-de-usuarios, casos-borde
    ├── 03-decisiones/           # ADR + indice-decisiones.md
    ├── 04-arquitectura/         # stack, backend, frontend, mobile, contrato-api (endpoints + DTO reales),
    │                            # testing-backend, testing-frontend, segundo-cerebro
    ├── 05-catedra/              # (en VeladaPass es 05-diseno) reglas de la materia:
    │                            #   catedra-frontend (el CLAUDE.md del profe, LITERAL), react-oficial (con links a react.dev),
    │                            #   catedra-backend [A DEFINIR: el programa dice Spring Boot y el proyecto es .NET]
    ├── 06-preguntas-abiertas/   # preguntas-abiertas.md: todo lo [A DEFINIR] que la IA no puede inventar
    ├── 07-bitacora/             # una nota por sesión con cambios relevantes
    ├── 08-backlog/              # README, épicas, tareas/ (estado en frontmatter)
    ├── _plantillas/             # adr, nota, sesion, tarea
    └── _fuentes/                # solo lectura: los CLAUDE.md viejos, CAMBIOS_FRONTEND, auditorías, plan-entrega,
                                 # defensa, hallazgos, el docx de VeladaPass y los planes v1/v2
```

**Cadena de carga** (igual que VeladaPass): `CLAUDE.md` / regla de Cursor → `AGENTS.md` → `brain/README.md` → pasos 1 a 5 (visión, glosario, índice de decisiones, preguntas abiertas, cómo trabajar) → paso 6: la nota de la tarea + `05-catedra` + la nota de arquitectura que corresponda.

**Reglas de `AGENTS.md`** (adaptadas de VeladaPass):

1. Los ADR aceptados son vinculantes. Si una tarea choca con uno, se avisa nombrando el ADR.
2. Toda decisión nueva lleva su ADR (plantilla). No se edita un ADR para cambiarlo: se crea uno que lo reemplaza.
3. Nada inventado: lo que está `[A DEFINIR]` no se completa con un valor supuesto.
4. **Prioridad de fuentes:** pedido explícito > ADR aceptado > `05-catedra` > react.dev / docs oficiales de .NET > preguntar.
5. El contrato de la API vive en `04-arquitectura/contrato-api.md` y se verifica contra `backend/`, nunca se supone.
6. El estado de una tarea vive solo en su frontmatter y se cierra en el mismo PR que el código.
7. Bitácora por sesión con cambios relevantes.
8. Los cambios de reglas van en el mismo PR que el código que las implementa.
9. Commits sin coautoría de LLMs (P3).
10. `[[X]]` es X.md dentro de `brain/`; los nombres de nota son únicos.
11. Docs y UI en español rioplatense; código e identificadores en inglés.

---

## 2. Cómo se migra sin perder historial (tarea FND-01)

1. Clonar los dos repos **con historial completo** (sin `--depth`).
2. `git filter-repo --to-subdirectory-filter backend` en el back. En el front: `--to-subdirectory-filter frontend` y después `--path-rename frontend/CinemapiPhone/:mobile/`. Así `git log` y `git blame` siguen funcionando archivo por archivo. `git-filter-repo` es una herramienta de git que se instala en la máquina, no una dependencia del proyecto.
3. Repo nuevo: hacer `merge --allow-unrelated-histories` de los dos.
4. Ajustes mínimos para que arranque igual que antes: `.gitignore` de la raíz, unificar `.claude/`, sacar `CinemapiPhone` del `eslint.config.js`, rutas de `.vscode/launch.json`, links `../CinemAPI` en los docs.
5. Verificar:
   - `frontend/`: `npm ci`, lint, build y test acá.
   - `backend/`: `dotnet build` y los tests unitarios acá, si hay SDK de .NET 10. Si no, en su máquina. Los tests de integración necesitan LocalDB (Windows): se corren en la máquina de ustedes.
6. Push a `main` del repo nuevo y **archivar** (no borrar) `CinemAPI` y `CinemAPIFront`, con un README que apunte al monorepo. Lo ya entregado sigue visible en las URL viejas.

Estimación: **FND-01 + FND-02 ≈ un día**. Lo largo no es git, es cargar `brain/` bien (que un agente sin historial responda bien leyendo solo el vault, como el criterio de validación de VeladaPass).

---

## 3. ADR iniciales (salen de lo que ya está decidido)

| ADR | Título | Área | Estado propuesto |
|---|---|---|---|
| 0001 | Monorepo backend/frontend/mobile + brain | proceso | propuesta (P1) |
| 0002 | `brain/` como fuente de verdad (segundo cerebro) | proceso | propuesta |
| 0003 | Commits sin coautoría de LLMs | proceso | propuesta (P3) |
| 0004 | Back: Services + Repositories + Controllers, sin MediatR/CQRS/AutoMapper | stack | aceptada (ya vigente) |
| 0005 | Back: JWT propio + `PasswordHasher`, roles SuperAdmin/Admin/Client | stack | aceptada |
| 0006 | Soft delete con `IsActive` en todas las entidades | producto | aceptada |
| 0007 | Errores como ProblemDetails, mensaje en `detail` | stack | aceptada |
| 0008 | Reglas de compra (1–10 butacas, cancelación hasta 2 h antes, cargo vigente congelado) | producto | aceptada |
| 0009 | Front: capa `api/` separada de los componentes (feedback del profe) | stack | aceptada |
| 0010 | Front: genéricos EntityForm/Card/Grid (feedback del profe) | stack | aceptada |
| 0011 | Sin estilos inline ni comentarios en español (feedback del profe) | proceso | aceptada |
| 0012 | Si la cátedra choca con una decisión vieja del proyecto, gana la cátedra (D1) | proceso | propuesta |
| 0013 | Auth del front con Context + jwt-decode (reemplaza `session.js` externo) | stack | propuesta |
| 0014 | Notificaciones con react-toastify + ConfirmModal (sin `window.confirm`) | stack | propuesta |
| 0015 | UI con react-bootstrap en lugar de CSS propio | stack | propuesta |
| 0016 | Un componente por carpeta camelCase (D4) | stack | propuesta |
| 0017 | Sin `React.lazy` ni error boundary de clase (D3) | stack | propuesta |
| 0018 | Services del front con async/await + throw (no onSuccess/onError) (D6) | stack | propuesta |
| 0019 | Contraseña: ≥ 8, mayúscula, minúscula y número, validada en back y front | producto | propuesta |

---

## 4. Backlog en épicas y tareas

Las 36 iteraciones del plan v1 pasan a ser tareas con ID, `depende_de` y criterios de aceptación. FND bloquea al resto.

| Épica | Tareas | Contenido (iteraciones del v1) |
|---|---|---|
| **FND** Fundaciones | FND-01 monorepo con historial · FND-02 cargar `brain/` (ADR, glosario, dominio, contrato-api, cátedra, backlog) · FND-03 `AGENTS.md` + `CLAUDE.md` + `.claude/` unificado (skills reescritas, v1 it. 00–01) · FND-04 CI · FND-05 archivar los repos viejos | nuevo |
| **BAS** Base de la cátedra (front) | BAS-01 html/StrictMode/BrowserRouter/react-router · BAS-02 toasts · BAS-03 ConfirmModal · BAS-04 PageNotFound · BAS-05 `helpers/validations.js` | it. 02–06 |
| **AUT** Autenticación | AUT-01 AuthContext + jwt-decode · AUT-02 Protected con Outlet · AUT-03 AuthContainer + Login/Register · AUT-04 consumidores · AUT-05 regla de contraseña **en back y front** · AUT-06 ThemeContext (opcional) | it. 07–11 + nuevo |
| **GEN** Genéricos react-bootstrap | GEN-01 FieldInput/FieldBody · GEN-02 EntityForm · GEN-03 EntityCard · GEN-04 EntityGrid + LoadState · GEN-05 hooks con toasts | it. 12–16 |
| **ENT** Entidades | ENT-01 Géneros · ENT-02 Salas · ENT-03 Cargos · ENT-04 Usuarios · ENT-05 Películas · ENT-06 Funciones (sin N+1) | it. 17–22 |
| **PAG** Páginas y layouts | PAG-01 Cartelera · PAG-02 Ficha · PAG-03 Compra · PAG-04 Mis entradas · PAG-05 Ventas · PAG-06 Reportes · PAG-07 Layouts | it. 23–29 |
| **CIE** Cierre del front | CIE-01 capa api · CIE-02 utils · CIE-03 index.css · CIE-04 README + tests + auditoría final | it. 30–33 |
| **BCK** Backend vs cátedra | BCK-01 auditar el back contra la cátedra de back (si hay apuntes, ver P5) · BCK-02 sacar de `CLAUDE.md` del back lo que pasa al vault | nuevo |
| **MOB** Mobile | MOB-01 login real con `POST /api/auth/login` (hoy acepta cualquier contraseña) · MOB-02 screens + bottom tabs + FlatList | it. 34–35 |

Plantilla de tarea (frontmatter como VeladaPass):

```yaml
---
id: ENT-01
titulo: Géneros con react-bootstrap, toasts y carpeta por componente
epica: ENT
tipo: refactor
estado: pendiente        # pendiente → en curso → en revision → hecha | bloqueada
depende_de: [GEN-03, GEN-05]
archivos: [frontend/src/components/Genres/*]
reglas: ["[[catedra-frontend]] §3, §4, §6", "[[0014-notificaciones]]", "[[0016-carpetas-camelcase]]"]
actualizado: 2026-11-30
---
```

**Cómo se reparten entre los dos:** la épica es el lote. Cada uno toma una tarea con `estado: pendiente` y sus dependencias en `hecha`, la marca `en curso` en su rama, y la cierra en el mismo PR que el código. Para ver quién está en qué: `grep -l "estado: en curso" brain/08-backlog/tareas/*.md`.

---

## 5. Preguntas abiertas (van a `06-preguntas-abiertas/`)

| | Pregunta | Recomendación |
|---|---|---|
| P1 | ¿Repo nuevo o convertir `CinemAPI` en el monorepo? | **Repo nuevo** y archivar los dos viejos: no se pierde nada y las URL de la entrega siguen andando. Ojo: desde esta sesión solo puedo crearlo **privado**; después lo pasan a público desde Settings, si los profes lo tienen que ver |
| P2 | ¿Se aceptan D1–D6 del plan v1? (cátedra gana, librerías de la cátedra, sin lazy, carpetas camelCase, mobile incluido, async/await) | Sí (pasan a ADR 0012–0018) |
| P3 | ¿Commits sin coautoría de LLMs, como el ADR-0036 de VeladaPass? | Decisión de ustedes. Si dicen que sí, dejo de agregar esas líneas |
| P4 | ¿Usan Cursor además de Claude Code? | Si no, se omite `.cursor/` |
| P5 | ¿Hay apuntes de la cátedra para el back? El programa habla de Java / Spring Boot y el proyecto es .NET | Si el profe ya lo aceptó, se registra en un ADR. Si no, `[A DEFINIR]` |
| P6 | CI del back: los tests de integración necesitan SQL Server LocalDB (Windows) | CI con solo los tests unitarios; integración local `[A DEFINIR]` |
