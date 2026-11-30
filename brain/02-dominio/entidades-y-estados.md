---
tipo: dominio
descripcion: Entidades del back con sus campos, estados y relaciones. Fuente, backend/Domain/Entities.
actualizado: 2026-11-30
---

# Entidades y estados

Fuente: `backend/Domain/Entities/*.cs`. Todos los `Id` son `Guid` generados por el servicio, nunca por el cliente. Todas las entidades implementan `IEntity` y tienen `IsActive` ([[0007-baja-logica-con-isactive]]).

```mermaid
erDiagram
    Genre ||--o{ Movie : clasifica
    Movie ||--o{ Showtime : "se proyecta en"
    Screen ||--o{ Showtime : aloja
    Showtime ||--o{ Purchase : vende
    User ||--o{ Purchase : hace
    Purchase ||--|{ Ticket : contiene
    Fee |o--o{ Purchase : "se aplicó a"
```

| Entidad | Campos | Notas |
|---|---|---|
| `Genre` | `Id`, `Name` (≤ 50, único), `IsActive` | — |
| `Movie` | `Id`, `Title` (≤ 150), `Synopsis` (≤ 5000, opcional), `DurationMinutes` (1–1000), `GenreId`, `ImageUrl` (URL ≤ 500, opcional), `ReleaseDate` (obligatoria), `SuggestedPrice` (0,01–1.000.000, opcional), `IsShowing` (por defecto `true`), `IsActive` | `IsShowing` = en cartelera; `IsActive` = baja lógica |
| `Screen` | `Id`, `Name` (≤ 50), `Rows` (1–26), `SeatsPerRow` (1–40), `Capacity` (calculada), `IsActive` | La sala es un rectángulo sin pasillos |
| `Showtime` | `Id`, `MovieId`, `ScreenId`, `StartTime` (hora local del cine), `Price` (0–1.000.000), `IsActive` | La hora de fin no se guarda: es `StartTime + DurationMinutes + 15` |
| `Purchase` | `Id`, `UserId`, `ShowtimeId`, `CreatedAt`, `Subtotal`, `FeeId?`, `FeeAmount`, `Total`, `Status`, `CancelledAt?`, `Tickets`, `IsActive` | Los importes quedan fijos al comprar |
| `Ticket` | `Id`, `PurchaseId`, `ShowtimeId`, `SeatRow`, `SeatNumber`, `Price`, `IsCancelled`, `IsActive` | Repite `ShowtimeId` para el índice único de la butaca |
| `Fee` | `Id`, `Name` (≤ 100), `Percentage` (0–100), `FixedAmount` (0–1.000.000), `IsCurrent`, `IsActive` | Hasta 2 decimales. A lo sumo uno vigente |
| `User` | `Id`, `Name` (≤ 100), `Email` (≤ 150, único aun entre los dados de baja), `PasswordHash`, `Role`, `IsActive` | El hash nunca sale de la API |

## Estados

| Qué | Valores | Cómo cambia |
|---|---|---|
| `Purchase.Status` | `Confirmed` → `Cancelled` | Lo cancela el cliente (solo las suyas, hasta 2 h antes) o el staff (cualquiera, siempre). No se puede cancelar dos veces (409) |
| `Ticket.IsCancelled` | `false` → `true` | Junto con su compra. La butaca vuelve a quedar libre |
| `Fee.IsCurrent` | Uno solo en `true` | Marcar uno como vigente desmarca al anterior, en una transacción |
| `Movie.IsShowing` | `true` / `false` | Se edita desde el ABM. Con `false` no se programan funciones ni se compran entradas |
| `IsActive` (todas) | `true` → `false` | Baja lógica. Solo los usuarios se pueden reactivar |

## Cálculos

- **Cargo de una compra:** `round(subtotal × Percentage / 100 + FixedAmount, 2)`, con 0,005 redondeando hacia arriba. El monto fijo es **por compra**, no por entrada.
- **Total:** `subtotal + cargo`. El front lo calcula igual para mostrarlo antes de confirmar (`frontend/src/utils/money.js`), pero el importe que vale es el que devuelve la compra.
