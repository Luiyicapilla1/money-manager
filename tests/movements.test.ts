import { describe, expect, it } from "vitest";

import {
  MOCK_MOVEMENTS,
  MOCK_PERIOD,
  type Movement,
  summarize,
  totalExpenses,
  totalIncome,
} from "@/src/lib/movements";

const positiveDataset: readonly Movement[] = [
  { id: "a", concept: "Nómina", category: "Salario", date: "2026-06-01", amount: 1000 },
  { id: "b", concept: "Extra", category: "Otros", date: "2026-06-05", amount: 200 },
  { id: "c", concept: "Alquiler", category: "Vivienda", date: "2026-06-03", amount: -400 },
  { id: "d", concept: "Compra", category: "Comida", date: "2026-06-07", amount: -100.5 },
];

const negativeDataset: readonly Movement[] = [
  { id: "a", concept: "Nómina", category: "Salario", date: "2026-06-01", amount: 500 },
  { id: "b", concept: "Alquiler", category: "Vivienda", date: "2026-06-03", amount: -800 },
];

describe("totalIncome", () => {
  it("sums only positive amounts", () => {
    expect(totalIncome(positiveDataset)).toBe(1200);
  });

  it("ignores negative amounts", () => {
    expect(totalIncome(negativeDataset)).toBe(500);
  });
});

describe("totalExpenses", () => {
  it("sums the absolute value of negative amounts", () => {
    expect(totalExpenses(positiveDataset)).toBe(500.5);
  });

  it("returns positive total for expenses", () => {
    expect(totalExpenses(negativeDataset)).toBe(800);
  });
});

describe("summarize", () => {
  it("computes savings as income minus expenses with positive savings", () => {
    expect(summarize(positiveDataset)).toEqual({
      income: 1200,
      expenses: 500.5,
      savings: 699.5,
    });
  });

  it("computes negative savings when expenses exceed income", () => {
    const result = summarize(negativeDataset);
    expect(result.savings).toBe(-300);
    expect(result.savings).toBeLessThan(0);
  });
});

describe("MOCK data", () => {
  it("exposes a period and at least six movements", () => {
    expect(MOCK_PERIOD).toEqual({ year: 2026, month: 6 });
    expect(MOCK_MOVEMENTS.length).toBeGreaterThanOrEqual(6);
  });

  it("encodes expenses as negative and incomes as positive amounts", () => {
    expect(MOCK_MOVEMENTS.some((m) => m.amount > 0)).toBe(true);
    expect(MOCK_MOVEMENTS.some((m) => m.amount < 0)).toBe(true);
  });

  it("produces a positive savings total for the main path", () => {
    expect(summarize(MOCK_MOVEMENTS).savings).toBeGreaterThan(0);
  });
});
