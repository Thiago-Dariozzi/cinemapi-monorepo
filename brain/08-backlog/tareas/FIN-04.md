---
id: FIN-04
titulo: "Back: sacar el código muerto"
epica: FIN
tipo: refactor
estado: pendiente
depende_de: [FIN-02]
orden: 66
archivos: ["backend/Infrastructure/Data/DataInitializer.cs", "backend/Application/Interfaces/IUnitOfWork.cs"]
actualizado: 2026-12-02
---

# FIN-04 — Back: sacar el código muerto

Épica: [[FIN]]

## Descripción

Mismo criterio de la devolución de los profesores (2026-12-01, a juan y a thiago): código que ya no hace falta. `DataInitializer` todavía convierte contraseñas guardadas en texto plano (de antes de la autenticación). `IUnitOfWork.ExecuteInTransactionAsync` es una capa propia sobre EF.

## Criterios de aceptación

- [ ] Sin la conversión de contraseñas viejas (la base ya no tiene ninguna en texto plano).
- [ ] `IUnitOfWork` revisado después de [[FIN-02]]: se queda solo lo que hace falta, o se usa el contexto directo como la cátedra (§7).
- [ ] DoD de `backend/` en verde (`dotnet build CinemAPI.slnx`, `dotnet test CinemAPI.slnx`, `dotnet format CinemAPI.slnx --verify-no-changes`) ([[como-trabajar]]).

## Archivos

- `backend/Infrastructure/Data/DataInitializer.cs`
- `backend/Application/Interfaces/IUnitOfWork.cs`

## Reglas

- [[catedra-backend]] §7, §14

## Depende de

- [[FIN-02]]

## Cómo revisar

(Se completa al abrir el PR: "Notas leídas", "Ya verificado" y "Revisión rápida", lo mismo que en el PR. Ver [[como-revisar]].)

## Notas

- PR:
