---
id: FIN-04
titulo: "Back: sacar el código muerto"
epica: FIN
tipo: refactor
estado: en revision
depende_de: [FIN-02]
orden: 66
archivos: ["backend/Infrastructure/Data/DataInitializer.cs", "backend/Application/Interfaces/IUnitOfWork.cs"]
actualizado: 2026-12-03
---

# FIN-04 — Back: sacar el código muerto

Épica: [[FIN]]

## Descripción

Mismo criterio de la devolución de los profesores (2026-12-01, a juan y a thiago): código que ya no hace falta. `DataInitializer` todavía convierte contraseñas guardadas en texto plano (de antes de la autenticación). `IUnitOfWork.ExecuteInTransactionAsync` es una capa propia sobre EF.

## Criterios de aceptación

- [x] Sin la conversión de contraseñas viejas (la base ya no tiene ninguna en texto plano).
- [x] `IUnitOfWork` revisado después de [[FIN-02]]: se queda solo lo que hace falta, o se usa el contexto directo como la cátedra (§7).
- [x] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Infrastructure/Data/DataInitializer.cs`
- `backend/Application/Interfaces/IUnitOfWork.cs`

## Reglas

- [[catedra-backend]] §7, §14

## Depende de

- [[FIN-02]]

## Cómo revisar

**Notas leídas:** [[FIN-04]], [[vision-y-alcance]], [[glosario]], [[como-trabajar]], [[catedra-backend]] §7 y §14, [[como-revisar]], [[backend]], [[testing-backend]], [[stack]], [[dotnet-oficial]] y las del hook ([[README]], [[indice-decisiones]], [[preguntas-abiertas]]).

**Ya verificado**

- `dotnet build CinemAPI.slnx` y `dotnet format CinemAPI.slnx --verify-no-changes` en verde.
- `dotnet test CinemAPI.slnx`: 336 de 339 en verde contra SQL Server de Linux. Hay 2 tests menos porque se sacaron los del caso de texto plano. La cadena de conexión del fixture se cambió solo para esa corrida y no se commiteó. Los otros 3 son `MigrationTests`, que necesitan LocalDB y los corre el CI en Windows.
- `IUnitOfWork`: se probó un `FeeService` con un solo guardado, sin la transacción, contra SQL Server. Cambiar el cargo vigente choca contra el índice único filtrado y responde 409, así que la transacción hace falta y se deja.
- La base local tiene 33 usuarios y todos tienen hash PBKDF2.
- Contra la API real, la API arranca sin errores y funcionan:
  - el login de un admin, del SuperAdmin inicial y del registro nuevo;
  - el 401 con una contraseña incorrecta;
  - el cambio de contraseña: después entra con la nueva y la vieja da 401.
- **No verificado:** la base de Juan (él trabaja en su propio repo).

**Revisión rápida**

| Paso | Dónde | Qué hacer | Qué tendría que pasar |
|---|---|---|---|
| 1 | `backend/`, con tu base local | `dotnet run --project WebApi --launch-profile http` | Arranca sin errores |
| 2 | `/login` del front | Entrar con tu usuario | Entra como siempre |

Mirar en el código:

- `Infrastructure/Data/DataInitializer.cs`: solo queda el SuperAdmin inicial y los datos de prueba.
- `Infrastructure/Security/PasswordHasherAdapter.cs`: `Verify` sin el chequeo de texto plano.

## Notas

- Se sacó `UpgradeLegacyPasswordsAsync` de `DataInitializer` y su mensaje de log. Del hasher se sacaron `IsHash` y `HashPrefix`, que solo servían para reconocer una contraseña en texto plano. También se sacaron sus 2 tests.
- `IUnitOfWork` queda con sus tres métodos, porque los tres se usan:
  - `SaveChangesAsync`: en casi todos los servicios.
  - `TrySaveChangesAsync`: donde un índice único puede rechazar el guardado (409).
  - `ExecuteInTransactionAsync`: solo en `FeeService`. El índice único filtrado de `IsCurrent` obliga a desmarcar el cargo vigente anterior antes de marcar el nuevo, y EF no ordena así los `UPDATE`. Se probó sacarla y da 409.
- Se buscaron métodos de interfaces, estáticos y tipos sin uso en el back: no hay otros. Lo que aparece sin referencias se usa por reflexión (controllers, configuraciones de EF) o como extensiones.
- Una base que todavía tenga contraseñas en texto plano dejaría de poder entrar con esos usuarios. No hay ninguna: la conversión corría en cada arranque desde que se sumó la autenticación (commit `989d886`, 2026-10-26, antes de la entrega), y la base de la entrega en Azure se crea de cero ([[BCK-13]]).
- PR: https://github.com/Thiago-Dariozzi/cinemapi-monorepo/pull/20
