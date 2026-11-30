---
tipo: dominio
descripcion: Reglas de compra y cancelación de entradas, con sus mensajes de error. Fuente, backend/Application/Services/PurchaseService.cs.
actualizado: 2026-11-30
---

# Reglas de compra

Las concentra `PurchaseService` ([[0009-reglas-de-compra]]). Los mensajes entre comillas son los que devuelve la API en `detail` y el front los muestra tal cual.

## Comprar (`POST /api/purchase`, solo `Client`)

| Regla | Si no se cumple |
|---|---|
| Entre 1 y 10 butacas, sin repetir | 400 "Elegí entre 1 y 10 butacas por compra." |
| Cada butaca con fila y número, dentro de `Rows × SeatsPerRow` | 400 "Cada butaca tiene que indicar fila y número." |
| La función existe y está activa | 400 (referencia inválida a "la función") |
| La función no empezó (hora local del cine) | 400 "La función ya empezó: no se pueden comprar entradas." |
| La película está en cartelera (`IsShowing`) | 400 "La película de esta función no está en cartelera." |
| La sala está activa | 400 "La sala de esta función no está disponible." |
| Las butacas están libres | 409 "Alguna de las butacas elegidas se acaba de vender. Actualizá el mapa y elegí otras." (o el nombre de la butaca, si ya estaba vendida) |

- **La carrera por una butaca la decide la base:** un índice único filtrado `(ShowtimeId, SeatRow, SeatNumber) WHERE IsCancelled = 0`. El front, ante un 409 (`err.status === 409`), recarga el mapa.
- **Importes:** subtotal = precio de la función × cantidad. Al cargo se le aplica el `Fee` vigente en ese momento, y todo queda guardado en la compra.
- El `userId` sale del token (`ICurrentUser`), nunca del body.

## Cancelar

| Quién | Ruta | Regla |
|---|---|---|
| Cliente | `POST /api/purchase/mine/{id}/cancel` | Solo las suyas (403 "Solo podés cancelar tus propias compras."), hasta 2 h antes de la función (400 "Las compras se pueden cancelar hasta 2 horas antes de la función.") |
| Staff | `POST /api/purchase/{id}/cancel` | Cualquiera, en cualquier momento |
| Todos | — | Una compra ya cancelada → 409 "La compra ya estaba cancelada." |

`PurchaseResponse.CanCancel` le avisa al front si el usuario actual puede cancelar esa compra.

## Lo vendido se protege (409)

- Una función con entradas vendidas no se borra: "La función tiene entradas vendidas: cancelá esas compras antes de borrarla." Tampoco se le cambia la hora, la sala ni la película.
- Una sala con funciones próximas no se da de baja.
- Una sala no se achica si eso deja afuera butacas vendidas.

## Ventas (`GET /api/purchase`, staff)

Filtros: `movieId`, `showtimeId`, `from`, `to` (fecha de compra, `DateOnly`) y `status` (`Confirmed` / `Cancelled`). Si `from` es posterior a `to`: 400 "La fecha 'desde' no puede ser posterior a la fecha 'hasta'."
