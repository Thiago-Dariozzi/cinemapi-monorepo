# VeladaPass --- Cómo se le da contexto a la IA

Nov 30, 2026 · \@Thiago

## Resumen

En VeladaPass la IA recibe el contexto desde el propio repo: todo vive
en brain/, un vault de Obsidian que es la fuente de verdad. Los agentes
entran siempre por AGENTS.md, que los manda a brain/README.md y a un
orden de lectura fijo. Así una sesión nueva arranca sin depender del
historial de conversaciones
([ADR-0035](https://github.com/loncho-richard/veladapass/blob/main/brain/03-decisiones/0035-segundo-cerebro-en-brain.md)).

-   **Proyecto:** marketplace web de entradas con QR para veladas de
    artes marciales y boxeo en Argentina. Dominio: veladapass.com.

-   **Repo:** monorepo con backend/ (FastAPI + DDD), frontend/ (React +
    Vite + TS) y brain/.

-   **Estado al 30/11/2026:** rama main en el commit 2154293. De 109
    tareas, 2 están hechas (FND-01 y FND-02) y 107 pendientes. backend/
    y frontend/ todavía están vacíos.

-   **Idioma:** documentación y UI en español rioplatense; código,
    identificadores y nombres de archivo de código en inglés.

Este documento describe la estructura sin modificar nada del repo.

## Estructura de archivos de contexto

El contexto se reparte en tres archivos de entrada en la raíz y el vault
brain/, numerado del 00 al 08 más dos carpetas de soporte.

veladapass/\
├── AGENTS.md \# instrucciones comunes a cualquier agente (la fuente)\
├── CLAUDE.md \# una sola línea: \@AGENTS.md\
├── .cursor/rules/brain.mdc \# regla alwaysApply de Cursor →
\@AGENTS.md\
├── README.md \# para personas: \"Antes de trabajar, leé AGENTS.md\"\
└── brain/ \# vault de Obsidian = segundo cerebro\
├── .obsidian/ \# config mínima versionada (app.json, templates.json)\
├── README.md \# punto de entrada: qué es, orden de lectura, mapa\
├── como-trabajar.md \# pasos para tomar, hacer y cerrar una tarea\
├── 00-inbox/ \# notas sin clasificar\
├── 01-producto/ \# visión, glosario, actores, modelo de negocio, cobro,
módulos, fases\
├── 02-dominio/ \# entidades y estados, procesos, reglas y casos borde,
no funcionales\
├── 03-decisiones/ \# 36 ADR + indice-decisiones.md\
├── 04-arquitectura/ \# stack, backend, frontend, testing, BD, infra,
segundo-cerebro\
├── 05-diseno/ \# tokens, componentes, marca, 42 pantallas, flujos
F1--F6\
├── 06-negocio/ \# investigación de precios, preguntas abiertas\
├── 07-bitacora/ \# una nota por sesión de trabajo\
├── 08-backlog/ \# README, 16 épicas, 109 tareas (estado en
frontmatter)\
├── \_plantillas/ \# adr, nota, sesion, tarea\
└── \_fuentes/ \# exportaciones originales, solo lectura

  --------------------------------------------------------------------------
  Archivo o carpeta         Rol en el         Contenido
                            contexto          
  ------------------------- ----------------- ------------------------------
  AGENTS.md                 Instrucciones y   Orden de arranque, 11 reglas,
                            reglas para todo  mapa del repo
                            agente            

  CLAUDE.md                 Puente para       Solo \@AGENTS.md
                            Claude Code       

  .cursor/rules/brain.mdc   Puente para       Seguir \@AGENTS.md y leer nota
                            Cursor            de tarea + fichas de pantalla
                            (alwaysApply:     
                            true)             

  brain/README.md           Índice del vault  Orden de lectura en 6 pasos y
                                              mapa de carpetas

  brain/como-trabajar.md    Guía de ejecución 6 pasos: elegir, leer, marcar,
                                              implementar, verificar, cerrar

  01-producto/              Qué es el         7 notas, incluido glosario.md
                            producto          (término → nombre en código)

  02-dominio/               Reglas del        4 notas
                            negocio           

  03-decisiones/            Lo decidido,      36 ADR (35 aceptadas, 1
                            vinculante        reemplazada) + índice

  04-arquitectura/          Cómo se construye 8 notas

  05-diseno/                Cómo se ve        52 .md, 63 .html y 63 .png;
                                              cada pantalla tiene ficha,
                                              captura y HTML de referencia

  06-negocio/               Lo que falta      preguntas-abiertas.md con los
                            definir           \[A DEFINIR\]

  07-bitacora/              Memoria entre     2 sesiones (2026-10-23 y
                            sesiones          2026-10-24)

  08-backlog/               Qué hay que hacer 16 épicas y 109 tareas

  \_plantillas/             Formato de notas  adr.md, nota.md, sesion.md,
                            nuevas            tarea.md

  \_fuentes/                Origen, solo      Análisis, stack, canvas de
                            lectura           diseño y backlog exportados el
                                              2026-10-24
  --------------------------------------------------------------------------

## Carga del cerebro

Cada herramienta tiene su archivo de arranque, pero todas terminan en
AGENTS.md y de ahí en brain/README.md. No hay instrucciones duplicadas:
CLAUDE.md y la regla de Cursor solo apuntan a AGENTS.md.


Las tres entradas convergen en AGENTS.md; desde brain/README.md se lee
lo general (pasos 1 a 5) y, si hay una tarea, su contexto específico
(paso 6).

### Orden de lectura en una sesión nueva

Lo fija brain/README.md:

1.  vision-y-alcance --- qué es VeladaPass y qué entra.

2.  glosario --- qué significa cada término y cómo se llama en el
    código.

3.  indice-decisiones --- lo decidido no se reabre sin pedido explícito.

4.  preguntas-abiertas --- no inventar valores para esto (precios).

5.  como-trabajar --- cómo tomar, hacer y cerrar una tarea.

6.  Según la tarea: su nota en 08-backlog/tareas/, las fichas de sus
    pantallas y la arquitectura.

### Contexto de una tarea del backlog

Lo fija como-trabajar.md, en este orden:

1.  La nota completa de la tarea (descripción y criterios de
    aceptación).

2.  La ficha de cada pantalla listada en pantallas
    (05-diseno/pantallas/\<actor\>/\<CODIGO\>-.../\<CODIGO\>.md) y su
    captura .png.

3.  Las secciones de 02-dominio/ que nombra \"Cubre del análisis\".

4.  La nota de arquitectura que corresponda (backend.md, frontend.md,
    testing-backend.md...).

5.  indice-decisiones, para no contradecir nada aceptado.

Cada nodo está enlazado: una tarea lista sus pantallas y dependencias,
una ficha de pantalla lista sus tareas, flujos y reglas, y el índice de
pantallas cruza código, ruta y tareas.

### Cómo se resuelven los links

\[\[X\]\] es el archivo X.md dentro de brain/, en cualquier carpeta,
porque los nombres de nota son únicos. Fuera de Obsidian se busca por
nombre de archivo. Ejemplo: \[\[G10\]\] es
brain/05-diseno/pantallas/gimnasio/G10-.../G10.md.

### Cómo se cargó el vault (FND-02)

-   Se definieron cuatro documentos de trabajo entre el 2026-10-20 y el
    2026-10-23: análisis del sistema, stack y arquitectura, canvas de
    diseño y backlog.

-   El 2026-10-24 se volcaron al vault: las decisiones pasaron de una
    tabla a 36 ADR, se sumó el glosario y los originales quedaron en
    \_fuentes/ como solo lectura.

-   Desde ese momento el vault es la fuente de verdad. Si algo de
    \_fuentes/ contradice una nota, vale la nota.

-   Criterio de validación: un agente sin contexto, leyendo solo
    AGENTS.md y el vault (sin \_fuentes/), respondió bien quién paga el
    fee en efectivo y cuándo cierra el consumo de créditos, citando
    ADR-0006, 0007 y 0011.

## Reglas y convenciones

Las reglas de AGENTS.md valen para Claude Code, Cursor, cualquier agente
compatible y cualquier persona que se sume.

### Reglas de AGENTS.md

  -----------------------------------------------------------------------
  Regla                            Qué exige
  -------------------------------- --------------------------------------
  Decisiones aceptadas son         Los ADR con estado: aceptada no se
  vinculantes                      contradicen sin pedido explícito. Si
                                   una tarea choca con uno, se avisa
                                   antes de seguir.

  Decisión nueva, ADR nuevo        Toda decisión de producto, negocio o
                                   stack usa \_plantillas/adr.md y se
                                   suma a indice-decisiones.md. No se
                                   edita un ADR para cambiarlo: se crea
                                   otro que lo reemplaza y el anterior
                                   pasa a reemplazada.

  Nada inventado                   Lo marcado \[A DEFINIR\] (por ejemplo,
                                   precios) no se completa con un valor
                                   supuesto: va por configuración.

  Pantallas                        El HTML de 05-diseno/pantallas/ es
                                   referencia visual. Se construye con
                                   frontend/src/shared/ui y los tokens de
                                   05-diseno/tokens.md.

  Stack y tests                    Stack en 04-arquitectura/. Tests del
                                   backend según testing-backend.md:
                                   espejo de src/, el test solo invoca y
                                   asierta, fixtures en el conftest.py
                                   más cercano.

  Estado de las tareas             Vive solo en el frontmatter de la nota
                                   en 08-backlog/tareas/. Se cierra en el
                                   mismo PR que el código.

  Bitácora por sesión              Sesión con cambios relevantes → nota
                                   en 07-bitacora/ con
                                   \_plantillas/sesion.md y notas
                                   afectadas actualizadas.

  Cambios de reglas junto al       Un cambio de regla de negocio o de
  código                           stack va en el mismo PR que el código
                                   que lo implementa.

  Commits sin coautoría de LLMs    Ningún commit ni PR lleva
                                   Co-Authored-By de un modelo ni líneas
                                   tipo \"Generated with\" (ADR-0036).

  Links                            \[\[X\]\] es X.md dentro de brain/;
                                   nombres de nota únicos.

  Idioma                           Docs y UI en español rioplatense;
                                   código e identificadores en inglés.
  -----------------------------------------------------------------------

Además, los cambios a main entran por pull request con el CI en verde.
La configuración del VPS (Nginx, certbot, PostgreSQL, backups) no se
versiona; los pasos están en 04-arquitectura/infra-y-deploy.md.

### Convenciones de notas

-   Archivos en kebab-case sin tildes; el título legible va en el H1.

-   Una nota por tema, enlazada con \[\[wikilinks\]\].

-   Frontmatter con tipo, descripcion y actualizado (AAAA-MM-DD); las
    tareas suman estado.

-   Lo no definido se escribe \[A DEFINIR\].

-   Obsidian crea las notas nuevas en 00-inbox/ y toma las plantillas de
    \_plantillas/.

### Frontmatter por tipo de nota

  ----------------------------------------------------------------------------------------
  Tipo       Campos                                Ejemplo
  ---------- ------------------------------------- ---------------------------------------
  ADR        tipo: adr, id, estado (propuesta,     0036-commits-sin-coautoria-de-llms.md
             aceptada, reemplazada), area, fecha,  
             reemplaza, reemplazada_por,           
             actualizado                           

  Tarea      id, titulo, epica, fase, tipo,        FND-02.md
             estado, pantallas, depende_de, orden, 
             actualizado                           

  Pantalla   id, nombre, actor, fase, ruta,        C01.md
             tareas, tipo: pantalla, actualizado   

  Flujo      id, nombre, tipo: flujo, actualizado  F1.md

  Sesión     tipo: sesion, actualizado             2026-10-24-monorepo-y-vault.md
  ----------------------------------------------------------------------------------------

Cuerpo de un ADR: Contexto, Decisión, Alternativas descartadas y
Consecuencias. Cuerpo de una tarea: descripción, Criterios de aceptación
(checklist), Pantallas, Depende de y Notas.

### Lo que la IA no puede inventar

Según 06-negocio/preguntas-abiertas.md, siguen \[A DEFINIR\]:

-   Precio por crédito (se descartó \$350 por bajo).

-   Porcentaje y mínimo del cargo por servicio online (referencia de
    mercado: 10--15 %).

-   Encuadre fiscal de la plataforma, el cargo y los créditos.

-   Base de cálculo y redondeo del margen de sobreemisión de 20--50 %.

-   Si las invitaciones de cortesía consumen crédito en eventos con
    efectivo.

### Decisiones registradas

36 ADR fechados entre el 2026-10-20 y el 2026-10-24: 35 aceptados y 1
reemplazado (ADR-0020, reemplazado por ADR-0021 sobre reembolsos). Por
área: 20 de producto, 1 de diseño, 1 de marca, 1 de negocio, 6 de stack,
5 de infra y 2 de proceso. Los dos de proceso son los que gobiernan el
contexto: ADR-0035 (segundo cerebro en brain/ como fuente de verdad) y
ADR-0036 (commits sin coautoría de LLMs).

## Flujo de trabajo y mantenimiento del contexto

El contexto se mantiene vivo porque cada tarea se cierra actualizando el
vault en el mismo PR que el código.

### Pasos para trabajar una tarea (como-trabajar.md)

1.  **Elegir la tarea** en 08-backlog/tareas/. Revisar que todo
    depende_de esté en estado: hecha; si no, avisar.

2.  **Leer el contexto** en el orden de la sección anterior.

3.  **Marcar la tarea** estado: en curso con la fecha en actualizado.

4.  **Implementar** siguiendo el stack: pantallas con componentes y
    tokens, tests según testing-backend.

5.  **Verificar** cada criterio de aceptación. Si uno no se cumple,
    anotarlo en Notas y no marcar la tarea como hecha.

6.  **Cerrar** en el mismo PR que el código:

    -   tildar los criterios cumplidos;

    -   estado: hecha (o en revision) y fecha;

    -   link al PR en Notas;

    -   si cambió una decisión, ADR nuevo e indice-decisiones
        actualizado;

    -   si la sesión dejó algo relevante, nota en 07-bitacora/.

### Estados de tarea

pendiente → en curso → en revision → hecha, más bloqueada. El estado
está solo en el frontmatter de la tarea: ni las épicas ni el índice lo
repiten. Fuera de Obsidian se consulta con:

grep -l \"estado: en curso\" brain/08-backlog/tareas/\*.md

Con el plugin Dataview, el README del backlog y cada épica muestran
tablas de progreso; sin el plugin se ven como bloques de código.

### Cómo se cambia una decisión

1.  Crear un ADR con \_plantillas/adr.md y el siguiente número libre
    (hoy, 0037).

2.  Poner reemplaza en el nuevo.

3.  En el anterior, estado: reemplazada y reemplazada_por.

4.  Actualizar la tabla de indice-decisiones.md.

### Backlog

109 tareas en 16 épicas: 86 del MVP, 13 de fase 2, 4 de fase 3 y 6 de
extensiones. Una tarea nueva usa el siguiente número de su épica (por
ejemplo EVT-11) y se suma a la tabla de la épica. FND (Fundaciones)
bloquea al resto; las próximas son FND-03 a FND-13.

## Instrucciones para la IA que recibe este documento

Si te pasaron este documento, trabajás en VeladaPass con estas reglas:

1.  La fuente de verdad es brain/ en el repo loncho-richard/veladapass,
    no este resumen ni el historial de chats. Si tenés acceso al repo,
    empezá por AGENTS.md y seguí el orden de lectura de brain/README.md.

2.  Si no tenés acceso, pedí las notas que necesites por nombre: la nota
    de la tarea (FND-03.md), las fichas de pantalla (C01.md),
    glosario.md, indice-decisiones.md, preguntas-abiertas.md.

3.  No contradigas un ADR aceptado. Si lo que te piden choca con uno,
    avisá y nombrá el ADR antes de seguir.

4.  No inventes precios, porcentajes ni nada marcado \[A DEFINIR\]:
    dejalo configurable.

5.  Usá los términos del glosario y sus nombres en inglés para el código
    (event, ticket, credit_balance...).

6.  Escribí la documentación y la UI en español rioplatense; código,
    identificadores y nombres de archivo de código en inglés.

7.  No uses el HTML de las pantallas como código: es referencia visual.
    Construí con frontend/src/shared/ui y tokens.md.

8.  Si proponés cambios al vault, respetá las plantillas y el
    frontmatter, y ponelos en el mismo PR que el código.

9.  No agregues Co-Authored-By ni \"Generated with\" en commits o PRs.

10. Al cerrar una sesión con cambios relevantes, proponé la nota de
    bitácora con \_plantillas/sesion.md.

## Fuentes

Archivos leídos en main (commit 2154293) el 30/11/2026, sin modificar el
repo:

-   [AGENTS.md](https://github.com/loncho-richard/veladapass/blob/main/AGENTS.md),
    [CLAUDE.md](https://github.com/loncho-richard/veladapass/blob/main/CLAUDE.md),
    [.cursor/rules/brain.mdc](https://github.com/loncho-richard/veladapass/blob/main/.cursor/rules/brain.mdc)

-   [brain/README.md](https://github.com/loncho-richard/veladapass/blob/main/brain/README.md),
    [como-trabajar.md](https://github.com/loncho-richard/veladapass/blob/main/brain/como-trabajar.md),
    [segundo-cerebro.md](https://github.com/loncho-richard/veladapass/blob/main/brain/04-arquitectura/segundo-cerebro.md)

-   [indice-decisiones.md](https://github.com/loncho-richard/veladapass/blob/main/brain/03-decisiones/indice-decisiones.md),
    [ADR-0035](https://github.com/loncho-richard/veladapass/blob/main/brain/03-decisiones/0035-segundo-cerebro-en-brain.md),
    [ADR-0036](https://github.com/loncho-richard/veladapass/blob/main/brain/03-decisiones/0036-commits-sin-coautoria-de-llms.md)

-   [08-backlog/README.md](https://github.com/loncho-richard/veladapass/blob/main/brain/08-backlog/README.md),
    [FND-02.md](https://github.com/loncho-richard/veladapass/blob/main/brain/08-backlog/tareas/FND-02.md),
    [pantallas/README.md](https://github.com/loncho-richard/veladapass/blob/main/brain/05-diseno/pantallas/README.md)

-   [preguntas-abiertas.md](https://github.com/loncho-richard/veladapass/blob/main/brain/06-negocio/preguntas-abiertas.md),
    [glosario.md](https://github.com/loncho-richard/veladapass/blob/main/brain/01-producto/glosario.md),
    [\_fuentes/README.md](https://github.com/loncho-richard/veladapass/blob/main/brain/_fuentes/README.md),
    \_plantillas/ y 07-bitacora/
