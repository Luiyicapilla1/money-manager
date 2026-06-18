import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import MovementsTable from "@/src/components/MovementsTable";
import type { Movement } from "@/src/lib/movements";

const movements: readonly Movement[] = [
  {
    id: "x1",
    concept: "Nómina",
    category: "Salario",
    date: "2026-06-01",
    amount: 2100,
  },
  {
    id: "x2",
    concept: "Alquiler",
    category: "Vivienda",
    date: "2026-06-03",
    amount: -850,
  },
];

describe("MovementsTable", () => {
  it("renders one row per movement", () => {
    render(<MovementsTable movements={movements} />);
    const rows = screen.getAllByRole("row");
    expect(rows).toHaveLength(movements.length + 1);
  });

  it("shows concept, category, date and amount for each movement", () => {
    render(<MovementsTable movements={movements} />);
    expect(screen.getByText("Nómina")).toBeInTheDocument();
    expect(screen.getByText("Salario")).toBeInTheDocument();
    expect(screen.getByText("2026-06-01")).toBeInTheDocument();
    expect(screen.getByText(/2\.100,00/)).toBeInTheDocument();
  });

  it("renders column headers", () => {
    render(<MovementsTable movements={movements} />);
    expect(screen.getByText("Concepto")).toBeInTheDocument();
    expect(screen.getByText("Categoría")).toBeInTheDocument();
    expect(screen.getByText("Fecha")).toBeInTheDocument();
    expect(screen.getByText("Importe")).toBeInTheDocument();
  });

  it("styles expense and income amounts differently", () => {
    const { container } = render(<MovementsTable movements={movements} />);
    const income = container.querySelector('[data-kind="income"]');
    const expense = container.querySelector('[data-kind="expense"]');
    expect(income).not.toBeNull();
    expect(expense).not.toBeNull();
    expect(income?.className).not.toEqual(expense?.className);
    expect(income?.className).toContain("emerald");
    expect(expense?.className).toContain("red");
  });

  it("shows an empty state when there are no movements", () => {
    render(<MovementsTable movements={[]} />);
    expect(screen.getByText("No hay movimientos este mes")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("formats amounts as euros", () => {
    render(<MovementsTable movements={movements} />);
    const expenseRow = screen.getByText("Alquiler").closest("tr");
    expect(expenseRow).not.toBeNull();
    const cell = within(expenseRow as HTMLElement).getByText(/850,00/);
    expect(cell.textContent).toContain("€");
  });
});
