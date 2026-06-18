# Tasks — initial_mokup (Mockup inicial)

> Orden de implementación. El implementer marca `[x]` al completar cada task.
> Cada task referencia los `R<n>` que cubre. No iniciar hasta aprobación
> humana del spec (`spec_ready` → `in_progress`).

## Datos y dominio

- [x] T1 — Crear `src/lib/movements.ts` con los tipos `MovementKind`,
  `Movement`, `MonthSummary` (todos `readonly`/`Readonly`). Cubre: R13, R14.
- [x] T2 — En `src/lib/movements.ts` definir `MOCK_PERIOD` y `MOCK_MOVEMENTS`
  (≥6 entradas, con al menos un ingreso `>0` y un gasto `<0`, ahorro total
  positivo). Cubre: R2, R13, R14.
- [x] T3 — En `src/lib/movements.ts` implementar `totalIncome`,
  `totalExpenses` y `summarize` como funciones puras. Cubre: R3, R4, R5.
- [x] T4 — Crear `src/lib/format.ts` con `formatEuro` usando
  `Intl.NumberFormat("es-ES", ...)`. Cubre: R10.

## Presentación

- [x] T5 — Crear `src/components/SummaryCard.tsx` (Server Component) que
  renderiza label + importe formateado y aplica clase según `tone`
  (neutral/positive/negative). Cubre: R6, R7, R10, R11.
- [x] T6 — Crear `src/components/MovementsTable.tsx` (Server Component) con
  cabeceras Concepto/Categoría/Fecha/Importe, una fila por movimiento,
  importe formateado, estilo distinto gasto vs ingreso, y estado vacío.
  Cubre: R8, R9, R10, R11, R12.
- [x] T7 — Reescribir `src/app/page.tsx` como dashboard: título
  "Money Manager", periodo desde `MOCK_PERIOD`, tres `SummaryCard`
  (Ingresos/Gastos/Ahorro con `tone` por signo) y `MovementsTable`.
  Cubre: R1, R2, R3, R4, R5, R6, R7, R8.
- [x] T8 — Actualizar `src/app/layout.tsx`: `metadata.title` = "Money
  Manager", `description` con el objetivo del usuario, `lang="es"`.
  Cubre: R1.

## Tooling de tests

- [x] T9 — Configurar el runner de tests y React Testing Library en el
  proyecto (script `test` en `package.json` + config). Si requiere
  dependencias dev no permitidas por `docs/architecture.md` §3, marcar la
  feature `blocked` y consultar antes de instalar. Cubre: (habilitador de
  T10–T15). NOTA: dependencias dev (Vitest + RTL + jsdom) AUTORIZADAS
  explícitamente por el humano.

## Tests unitarios (dominio)

- [x] T10 — `tests/movements.test.ts`: `totalIncome` suma solo importes
  positivos; `totalExpenses` suma `abs` de los negativos. Cubre: R3, R4, R14.
- [x] T11 — `tests/movements.test.ts`: `summarize` devuelve
  `savings = income - expenses` con dataset de ahorro positivo y con dataset
  de ahorro negativo. Cubre: R5.
- [x] T12 — `tests/format.test.ts`: `formatEuro` produce el formato es-ES con
  dos decimales y símbolo `€`. Cubre: R10.

## Tests de componente (React Testing Library)

- [x] T13 — `tests/SummaryCard.test.tsx`: renderiza label + importe; con
  ahorro negativo aplica el estilo/prefijo negativo y con ahorro ≥0 el
  positivo. Cubre: R6, R7, R10, R11.
- [x] T14 — `tests/MovementsTable.test.tsx`: renderiza una fila por
  movimiento con concepto, categoría, fecha e importe; gasto e ingreso con
  estilo distinto; con lista vacía muestra "No hay movimientos este mes".
  Cubre: R8, R9, R10, R11, R12.
- [x] T15 — `tests/page.test.tsx`: la página muestra "Money Manager", el
  periodo, y las tres tarjetas (Ingresos/Gastos/Ahorro) con los totales
  derivados de `MOCK_MOVEMENTS`. Cubre: R1, R2, R3, R4, R5.

## Cobertura R ↔ Task

- R1 → T7, T8 · R2 → T2, T7, T15 · R3 → T3, T10, T15 · R4 → T3, T10, T15
- R5 → T3, T11, T15 · R6 → T5, T13 · R7 → T5, T13 · R8 → T6, T7
- R9 → T6, T14 · R10 → T4, T5, T6, T12, T13, T14 · R11 → T5, T6, T13, T14
- R12 → T6, T14 · R13 → T1, T2 · R14 → T1, T2, T10
