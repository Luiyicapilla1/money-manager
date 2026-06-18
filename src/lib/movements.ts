// Modelo de movimientos y datos mock del mockup inicial.

export type MovementKind = "income" | "expense";

export interface Movement {
  readonly id: string;
  readonly concept: string;
  readonly category: string;
  readonly date: string;
  readonly amount: number;
}

export interface MonthSummary {
  readonly income: number;
  readonly expenses: number;
  readonly savings: number;
}

export const MOCK_PERIOD: { readonly year: number; readonly month: number } = {
  year: 2026,
  month: 6,
};

export const MOCK_MOVEMENTS: readonly Movement[] = [
  {
    id: "m1",
    concept: "Nómina",
    category: "Salario",
    date: "2026-06-01",
    amount: 2100.0,
  },
  {
    id: "m2",
    concept: "Alquiler",
    category: "Vivienda",
    date: "2026-06-03",
    amount: -850.0,
  },
  {
    id: "m3",
    concept: "Supermercado",
    category: "Alimentación",
    date: "2026-06-07",
    amount: -240.5,
  },
  {
    id: "m4",
    concept: "Suscripción música",
    category: "Ocio",
    date: "2026-06-10",
    amount: -12.99,
  },
  {
    id: "m5",
    concept: "Venta de segunda mano",
    category: "Otros ingresos",
    date: "2026-06-12",
    amount: 75.0,
  },
  {
    id: "m6",
    concept: "Factura de luz",
    category: "Suministros",
    date: "2026-06-15",
    amount: -64.3,
  },
];

export function totalIncome(movements: readonly Movement[]): number {
  return movements
    .filter((movement) => movement.amount > 0)
    .reduce((sum, movement) => sum + movement.amount, 0);
}

export function totalExpenses(movements: readonly Movement[]): number {
  return movements
    .filter((movement) => movement.amount < 0)
    .reduce((sum, movement) => sum + Math.abs(movement.amount), 0);
}

export function summarize(movements: readonly Movement[]): MonthSummary {
  const income = totalIncome(movements);
  const expenses = totalExpenses(movements);
  return { income, expenses, savings: income - expenses };
}
