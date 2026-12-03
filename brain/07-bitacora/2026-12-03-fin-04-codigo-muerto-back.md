---
tipo: sesion
actualizado: 2026-12-03
---

# 2026-12-03 — FIN-04: código muerto del back

## Qué se hizo

- [[FIN-04]]:
  - `DataInitializer` ya no convierte contraseñas en texto plano. Esa conversión venía de antes de la autenticación y la base ya no tiene ninguna contraseña así.
  - Del hasher se sacaron `IsHash` y `HashPrefix`, que solo servían para ese caso, y también sus 2 tests.
- `IUnitOfWork` se revisó y quedan sus tres métodos. Se probó guardar el cambio de cargo vigente sin la transacción, contra SQL Server, y el índice único filtrado lo rechaza: la transacción hace falta.
- Se buscaron métodos y tipos sin uso en todo el back, y no apareció ninguno más.
- [[FIN-03]] y [[BCK-09]] pasaron a `hecha` (se mergearon en el PR #19).

## Decisiones

- Ninguna nueva. Lo de `IUnitOfWork` quedó explicado en [[FIN-04]] y en [[backend]] (fila "Persistencia").

## Notas afectadas

- [[backend]] ("Arranque"), `backend/README.md` y la skill `dotnet-csharp`, que todavía hablaba de "contraseñas en texto plano: deuda conocida".

## Pendientes

- Fuera de alcance: [[pantallas-por-rol]] y [[PAG-07]] todavía nombran `routes/LegacyMovieRedirect.jsx`, que se borró en [[FIN-01]].
- Siguiente en el plan de [[FIN]]: [[GEN-05]].
