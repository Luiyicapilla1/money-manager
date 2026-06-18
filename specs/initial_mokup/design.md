# Design — initial_mokup (Mockup inicial)

## Objetivo

Maquetar la primera pantalla de money-manager: un dashboard estático que
muestra el resumen mensual (ingresos, gastos, ahorro) y la tabla de
movimientos del mes, alimentado por datos mock en memoria. Sin backend, sin
persistencia, sin formularios funcionales.

## Decisión de stack (alternativa descartada)

La `description` de `feature_list.json` menciona una "CLI minimalista". Sin
embargo, el `package.json` real declara **Next.js 16.2.9 + React 19.2.4 +
Tailwind CSS 4 + TypeScript 5**, y `docs/architecture.md` describe
explícitamente una arquitectura de App Router (`src/app/`, `src/components/`,
`src/lib/`). El stack instalado manda.

- **Elegido:** UI web Next.js (App Router) con Tailwind. La página `/` es un
  Server Component que lee datos mock y compone componentes de presentación.
- **Descartado:** CLI. Motivo: no hay ninguna dependencia ni tooling de CLI
  instalado (`commander`, `yargs`, bin scripts), y `docs/architecture.md`
  prohíbe introducir dependencias externas sin discusión previa
  (estado `blocked`). Construir una CLI exigiría reescribir el andamiaje y
  contradecir la arquitectura documentada. Esta discrepancia se anota como
  riesgo para revisión humana.

## Capas (según docs/architecture.md)

- **Datos/Dominio (`src/lib/`)** — módulo de datos mock + funciones puras de
  cálculo de totales. Sin acceso a disco (es un mockup en memoria; no se
  introduce `storage.ts` todavía).
- **Presentación (`src/app/`, `src/components/`)** — Server Components que
  renderizan el dashboard. No se marca `"use client"` en ningún componente:
  el mockup es estático, sin estado ni eventos.

## Archivos a crear

### `src/lib/movements.ts` (dominio + datos mock)
Modelo del dominio y fuente de datos mock. Tipos `readonly` (inmutabilidad
por defecto, R13/R14).

```ts
// Modelo de movimientos y datos mock del mockup inicial.

export type MovementKind = "income" | "expense";

export interface Movement {
  readonly id: string;
  readonly concept: string;
  readonly category: string;
  readonly date: string; // ISO yyyy-mm-dd
  readonly amount: number; // positivo = ingreso, negativo = gasto (R14)
}

export interface MonthSummary {
  readonly income: number; // total ingresos, >= 0 (R3)
  readonly expenses: number; // total gastos, >= 0 en valor absoluto (R4)
  readonly savings: number; // income - expenses (R5)
}

export const MOCK_PERIOD: { readonly year: number; readonly month: number };

export const MOCK_MOVEMENTS: readonly Movement[];

export function totalIncome(movements: readonly Movement[]): number;     // R3
export function totalExpenses(movements: readonly Movement[]): number;   // R4
export function summarize(movements: readonly Movement[]): MonthSummary; // R5
```

- `totalIncome`: suma de `amount` de los movimientos con `amount > 0`.
- `totalExpenses`: suma de `Math.abs(amount)` de los movimientos con
  `amount < 0`.
- `summarize`: `{ income, expenses, savings: income - expenses }`.
- Funciones puras, sin React ni `fs`. Verificables por test unitario directo.

### `src/lib/format.ts` (utilidad de presentación de datos)
```ts
// Formato de importes monetarios en euros (es-ES).

export function formatEuro(amount: number): string; // R10
```
Usa `Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" })`.

### `src/components/SummaryCard.tsx` (Server Component)
```tsx
interface SummaryCardProps {
  readonly label: string;        // "Ingresos" | "Gastos" | "Ahorro"
  readonly amount: number;
  readonly tone: "neutral" | "positive" | "negative"; // R6, R7, R11
}
export default function SummaryCard(props: SummaryCardProps): JSX.Element;
```
Renderiza `label` + importe formateado con `formatEuro`. El `tone` decide la
clase Tailwind (p. ej. texto verde/positivo, rojo/negativo). Para "Ahorro",
el padre calcula `tone` según el signo (R6/R7).

### `src/components/MovementsTable.tsx` (Server Component)
```tsx
interface MovementsTableProps {
  readonly movements: readonly Movement[];
}
export default function MovementsTable(props: MovementsTableProps): JSX.Element;
```
- Cabeceras: Concepto, Categoría, Fecha, Importe (R9).
- Una `<tr>` por movimiento (R8); importe formateado con `formatEuro` (R10).
- Importe con clase distinta según `amount < 0` (gasto) vs `>= 0` (ingreso)
  (R11).
- Si `movements.length === 0`, renderiza el mensaje de estado vacío
  "No hay movimientos este mes" en vez de filas (R12).

### `src/app/page.tsx` (reescritura — dashboard)
Server Component. Reemplaza la plantilla de create-next-app:
- Título "Money Manager" (R1) y periodo a partir de `MOCK_PERIOD` (R2).
- `summarize(MOCK_MOVEMENTS)` → tres `SummaryCard` (Ingresos/Gastos/Ahorro)
  con `tone` correcto para Ahorro (R3, R4, R5, R6, R7).
- `MovementsTable movements={MOCK_MOVEMENTS}` (R8–R12).

## Archivos a modificar

### `src/app/layout.tsx`
Actualizar `metadata.title` a "Money Manager" y `description` a una frase del
objetivo del usuario. `lang="es"`. No cambia la estructura.

## Imports y alias

`tsconfig.json` mapea `@/*` a la raíz del proyecto, por lo que los imports
internos usan el prefijo `@/src/...` (p. ej.
`import { MOCK_MOVEMENTS } from "@/src/lib/movements"`). Agrupación según
`docs/conventions.md`: externos primero, luego `@/...`, luego relativos.

## Excepciones

No se añaden clases de error. Es un mockup estático sin operaciones que
puedan fallar (sin disco, sin red, sin entrada de usuario). Las funciones de
cálculo operan sobre arrays en memoria. (Si en el futuro se introduce
persistencia, ahí entrarían las excepciones de dominio descritas en
`docs/conventions.md`.)

## Datos mock (ejemplo de forma; el implementer fija valores concretos)

`MOCK_PERIOD = { year: 2026, month: 6 }`. `MOCK_MOVEMENTS`: ~6-8 entradas
mezclando ingresos (p. ej. "Nómina", categoría "Salario", `+2100.00`) y
gastos (p. ej. "Alquiler" `-850.00`, "Supermercado" `-240.50`, "Suscripción"
`-12.99`). Debe existir al menos un ingreso y un gasto para que R3/R4/R11
sean comprobables, y la combinación debe dar un ahorro positivo para el
camino principal de R7 (R6 se prueba con un dataset alternativo en el test).

## Verificación (resumen, ver tasks.md)

- Tests unitarios sobre `src/lib/movements.ts` y `src/lib/format.ts`
  (`totalIncome`, `totalExpenses`, `summarize`, `formatEuro`).
- Tests de componente (React Testing Library) sobre `SummaryCard`,
  `MovementsTable` y la página, comprobando texto/estilo visibles.

> Nota de tooling: el repo aún no tiene runner de tests ni React Testing
> Library configurados. Habilitarlos es parte del trabajo del implementer
> y se anota como riesgo (puede requerir dependencias dev → posible
> `blocked` según `docs/architecture.md` principio 3).
