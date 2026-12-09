---
tipo: dominio
descripcion: Reglas de películas, géneros, salas, funciones, cargos y reportes. Fuente, backend/Application/Services.
actualizado: 2026-12-09
---

# Reglas de catálogo

## Hora del cine

`Showtime.StartTime` se guarda en **hora local del cine**, sin zona horaria: así lo carga el front. Las reglas "ya empezó" y "2 horas antes" comparan contra `TimeProvider.GetLocalNow()`. Nunca se usa `DateTime.Now` en los servicios ([[backend]]).

## Películas

- `ReleaseDate` es obligatoria en el alta y en la edición.
- `GenreId` tiene que existir y estar activo. Si no: 400 (referencia inválida a "el género").
- `IsShowing = false` saca la película de la cartelera (`GET /api/movie/active`) y bloquea la compra.
- `SuggestedPrice` solo precarga el precio de una función nueva.

## Géneros

- El nombre es único: 409 "Ya existe un género equivalente: '<nombre>'."

## Salas

- Tamaño: de 1 a 26 filas (A–Z) y de 1 a 40 butacas por fila.
- No se da de baja si tiene funciones próximas, ni se achica si deja afuera butacas vendidas (409).

## Funciones

- Una función ocupa la sala durante `[StartTime, StartTime + duración + 15 min de limpieza]`.
- Dos funciones en la misma sala no se pueden superponer. Tocarse justo en el borde no cuenta como choque. Si chocan: 409 "La sala ya tiene programada la función '<película>' … esta función se superpone con esa franja."
- Una función no puede empezar en el pasado: crearla o moverla a un horario que ya pasó (o que empieza en este momento) da 400 "La función no puede empezar en el pasado: elegí una fecha y hora futuras." A una función que ya empezó se le puede seguir cambiando el precio, porque el horario no cambia ([[FIN-07]]).
- La sala y la película tienen que existir. En una edición se validan solo las referencias que cambian: una función de una película dada de baja se puede seguir reprogramando.
- El front muestra la ocupación del día con `GET /api/showtime/screen/{screenId}?date=` para avisar antes de guardar, pero quien valida es el back.
- Las reglas de lo vendido están en [[reglas-de-compra]].

## Cargos por servicio

- `Percentage` va de 0 a 100 y `FixedAmount` de 0 a 1.000.000, los dos con hasta 2 decimales (400 "El porcentaje y el monto fijo admiten hasta 2 decimales.").
- Hay a lo sumo un cargo vigente. Marcar uno nuevo desmarca al anterior dentro de una transacción. Si dos personas lo marcan a la vez: 409 "Otro cargo se marcó como vigente al mismo tiempo. Recargá la lista y volvé a intentar."
- Sin cargo vigente, las compras no suman cargo.

## Reportes (staff)

- **Ventas** (`GET /api/reports/sales?from=&to=`): rango de hasta 366 días, y `from` no puede ser posterior a `to`. Agrupa en SQL las compras confirmadas por el día en que se hicieron.
- **Ocupación** (`GET /api/reports/occupancy?date=`): por función del día, vendidas / capacidad / %, más el total del día.
- La capacidad que se usa es la de la sala **hoy**: si se achicó, una función vieja puede superar el 100 % (limitación conocida).
- El front solo muestra: **no suma** importes de los reportes.
