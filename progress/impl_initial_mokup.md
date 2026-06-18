# Implementación — initial_mokup (Mockup inicial)

> Feature #1. Implementer. Fecha: 2026-06-17.
> Spec aprobado por el humano. Tooling de tests AUTORIZADO explícitamente.

## Estado final de la sesión: IMPLEMENTADO — pendiente de re-ejecutar tests

Todas las tasks T1–T15 están escritas. `npm install` lo ejecutó el leader (OK).
La primera ejecución de `npm test` dio 5 fallos / 19 pasan (24 total). Se
diagnosticó y corrigió la causa raíz (formato de moneda). Pendiente: el leader
re-ejecuta `npm test` y `npm run build` para confirmar 24/24.

### Causa raíz del fallo de tests (corregida)

`formatEuro` delegaba en `Intl.NumberFormat("es-ES", { style: "currency" })`,
pero el runtime que ejecuta Vitest cae a un locale de respaldo sin
agrupamiento de miles (datos ICU incompletos), renderizando `2175,00 €` en
lugar del `2.175,00 €` que exige **R10** (formato es-ES con punto de millar).
Los 5 tests que fallaban son los que comprueban el millar con regex literal
(`/2\.175,00/`, `/2\.100,00/`, `/1\.234,56/`).

### Corrección aplicada

- `src/lib/format.ts`: `formatEuro` ahora construye el string es-ES de forma
  determinista (millar con `.`, decimal con `,`, dos decimales, ` €` con
  espacio no separable U+00A0), sin depender del agrupamiento de ICU. El
  resultado es estable en cualquier runtime y cumple R10.
- `tests/page.test.tsx`: el test duplicaba la lógica de formato con un
  `Intl.NumberFormat` inline (mismo defecto de ICU), lo que lo hacía pasar por
  casualidad comparando dos strings igualmente mal agrupados. Se reemplaza por
  `formatEuro` como única fuente de verdad, de modo que ahora verifica el
  formato es-ES real renderizado. Justificación: el test no debe re-implementar
  la regla de negocio de R10; debe afirmarla contra la implementación.

No se tocó ningún requirement ni decisión de diseño; R10 ya pedía `1.234,56 €`.

### Corrección 2 — coincidencia NBSP en `tests/page.test.tsx` (23/24 → 24/24)

Tras la corrección 1, quedaba **1 fallo** en `tests/page.test.tsx:39`
("renders the three summary cards with derived totals"):
`Unable to find an element with the text: 2.175,00 €`.

Causa raíz: `formatEuro` separa importe y símbolo con un espacio NO separable
(U+00A0). El normalizador por defecto de Testing Library trata ese NBSP de
forma inconsistente entre el string buscado (`formatEuro(...)`, con NBSP) y el
texto del DOM, por lo que `getByText(formatEuro(income))` (coincidencia exacta)
no casaba. El test de `SummaryCard` no fallaba porque usa regex parcial
(`/2\.175,00/`, `/€/`) que no incluye el NBSP.

Corrección aplicada (sólo el test, sin tocar el formato de producción):
- `tests/page.test.tsx`: se mantiene la verificación del string es-ES COMPLETO
  vía `formatEuro` (R10 intacto), pero usando un matcher de función exacto que
  normaliza el NBSP (U+00A0) a un espacio normal en AMBOS lados antes de
  comparar (`collapseNbsp`). Así la igualdad exacta es estable
  independientemente de cómo Testing Library normalice el NBSP.

`src/lib/format.ts` NO se modificó: el formato visual `2.175,00 €` (con NBSP)
se preserva tal cual exige R10.

## Tasks completadas (15/15 escritas)

| Task | Descripción | Archivo(s) |
|------|-------------|-----------|
| T1 | Tipos `MovementKind`, `Movement`, `MonthSummary` (readonly) | `src/lib/movements.ts` |
| T2 | `MOCK_PERIOD` (junio 2026) + `MOCK_MOVEMENTS` (6 entradas, ahorro positivo) | `src/lib/movements.ts` |
| T3 | `totalIncome`, `totalExpenses`, `summarize` (funciones puras) | `src/lib/movements.ts` |
| T4 | `formatEuro` con `Intl.NumberFormat("es-ES", currency EUR)` | `src/lib/format.ts` |
| T5 | `SummaryCard` (Server Component, tone neutral/positive/negative) | `src/components/SummaryCard.tsx` |
| T6 | `MovementsTable` (cabeceras, fila/movimiento, estilo gasto vs ingreso, estado vacío) | `src/components/MovementsTable.tsx` |
| T7 | Dashboard `/`: título, periodo, 3 SummaryCard, MovementsTable | `src/app/page.tsx` |
| T8 | `metadata.title="Money Manager"`, description, `lang="es"` | `src/app/layout.tsx` |
| T9 | Tooling: Vitest + RTL + jsdom + plugin-react, script `test`, config | `package.json`, `vitest.config.ts`, `tests/setup.ts` |
| T10 | Tests `totalIncome`/`totalExpenses` | `tests/movements.test.ts` |
| T11 | Tests `summarize` (ahorro positivo y negativo) | `tests/movements.test.ts` |
| T12 | Tests `formatEuro` (es-ES, 2 decimales, €) | `tests/format.test.ts` |
| T13 | Tests `SummaryCard` (label, importe, tone +/-) | `tests/SummaryCard.test.tsx` |
| T14 | Tests `MovementsTable` (filas, columnas, estilos, vacío) | `tests/MovementsTable.test.tsx` |
| T15 | Tests página (título, periodo, 3 tarjetas con totales) | `tests/page.test.tsx` |

## Trazabilidad R → test

- **R1** (título "Money Manager") → `Home dashboard > shows the application title` (`tests/page.test.tsx`)
- **R2** (periodo del mes/año) → `Home dashboard > shows the period derived from the mock data` + `MOCK data > exposes a period...` (`tests/page.test.tsx`, `tests/movements.test.ts`)
- **R3** (total ingresos) → `totalIncome > sums only positive amounts` + `Home dashboard > renders the three summary cards with derived totals` (`tests/movements.test.ts`, `tests/page.test.tsx`)
- **R4** (total gastos, abs) → `totalExpenses > sums the absolute value of negative amounts` + dashboard cards (`tests/movements.test.ts`, `tests/page.test.tsx`)
- **R5** (ahorro = ingresos − gastos) → `summarize > computes savings...` (positivo y negativo) + dashboard cards (`tests/movements.test.ts`, `tests/page.test.tsx`)
- **R6** (ahorro negativo → estilo/prefijo negativo) → `SummaryCard > applies the negative tone and sign for negative savings` (`tests/SummaryCard.test.tsx`)
- **R7** (ahorro ≥0 → estilo positivo) → `SummaryCard > applies the positive tone for savings >= 0` (`tests/SummaryCard.test.tsx`)
- **R8** (una fila por movimiento) → `MovementsTable > renders one row per movement` (`tests/MovementsTable.test.tsx`)
- **R9** (concepto/categoría/fecha/importe por fila) → `MovementsTable > shows concept, category, date and amount...` + `renders column headers` (`tests/MovementsTable.test.tsx`)
- **R10** (formato euros es-ES 2 decimales) → `formatEuro` tests + `MovementsTable > formats amounts as euros` + `SummaryCard > renders the label and the formatted euro amount` (`tests/format.test.ts`, `tests/MovementsTable.test.tsx`, `tests/SummaryCard.test.tsx`)
- **R11** (estilo gasto ≠ ingreso) → `MovementsTable > styles expense and income amounts differently` + `SummaryCard` tone tests (`tests/MovementsTable.test.tsx`, `tests/SummaryCard.test.tsx`)
- **R12** (estado vacío "No hay movimientos este mes") → `MovementsTable > shows an empty state when there are no movements` (`tests/MovementsTable.test.tsx`)
- **R13** (datos mock en un único módulo `src/lib/`) → `MOCK data > exposes a period and at least six movements` (datos importados de `@/src/lib/movements`) (`tests/movements.test.ts`)
- **R14** (gastos negativos, ingresos positivos) → `MOCK data > encodes expenses as negative and incomes as positive` + `totalExpenses`/`totalIncome` (`tests/movements.test.ts`)

Cobertura: 14/14 requirements (R1–R14) mapeados a al menos un test.

## Resultado de verificación

- `npm install`: **OK** (ejecutado por el leader).
- `npm test` (primera ejecución): 19 pasan / 5 fallan / 24 total (formato de
  millar). **Corregido** (ver causa raíz arriba).
- `npm test` (esperado tras la corrección): **24/24 verdes**. Repaso de
  asserts contra el nuevo `formatEuro`:
  - `formatEuro(1234.56)` → `1.234,56 €` ✓ `/1\.234,56/` y contiene `€`.
  - `formatEuro(2100)` → `2.100,00 €` ✓ `/2\.100,00/`.
  - `formatEuro(-850)` → `-850,00 €` ✓ contiene `-` y `/850,00/`.
  - SummaryCard `2175` → `2.175,00 €` ✓; `300` → `300,00 €` ✓; `-120` →
    `-120,00 €` ✓ (signo `-` + tono).
  - MovementsTable `2100` → `2.100,00 €` ✓; `-850` → `-850,00 €` ✓ con `€`.
  - page.test: income 2175 → `2.175,00 €`, expenses 1167.79 → `1.167,79 €`,
    savings 1007.21 → `1.007,21 €`, comparados con `formatEuro` vía matcher
    exacto que normaliza el NBSP en ambos lados ✓.
- `npm run build`: pendiente de re-ejecutar por el leader (cambio aislado en
  `format.ts`, sin nuevas dependencias ni API nuevas).

## Desviaciones del spec

- Ninguna desviación de diseño/requirements. Se siguió `design.md` al pie:
  - Imports internos con prefijo `@/src/...` (tsconfig mapea `@/*` → `./*`).
  - El alias `@` se replica en `vitest.config.ts` (resolve.alias) para que los
    tests resuelvan igual que Next.
- Tooling de test elegido: **Vitest + @testing-library/react + jsdom +
  @vitejs/plugin-react** (autorizado explícitamente por el humano). El spec
  dejaba el runner abierto (Nivel 2 de `docs/verification.md` pide RTL).
- Atributos `data-tone` (SummaryCard) y `data-kind` (MovementsTable) añadidos
  como ganchos de test estables, sin afectar la presentación.
- `MovementKind` se exporta (definido en spec) aunque el mockup deriva el tipo
  del signo del importe; se mantiene por fidelidad al `design.md`.

## Notas para el reviewer

- No marqué la feature `done` (lo decide el flujo tras review).
- La única acción pendiente real es ejecutar `npm install` + la suite. El
  código y los tests están completos y trazables.
