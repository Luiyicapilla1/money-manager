import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/src/app/page";
import { formatEuro } from "@/src/lib/format";
import {
  MOCK_MOVEMENTS,
  summarize,
  totalExpenses,
  totalIncome,
} from "@/src/lib/movements";

describe("Home dashboard", () => {
  it("shows the application title", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Money Manager", level: 1 }),
    ).toBeInTheDocument();
  });

  it("shows the period derived from the mock data", () => {
    render(<Home />);
    expect(screen.getByText(/junio 2026/)).toBeInTheDocument();
  });

  it("renders the three summary cards with derived totals", () => {
    render(<Home />);
    const income = totalIncome(MOCK_MOVEMENTS);
    const expenses = totalExpenses(MOCK_MOVEMENTS);
    const savings = summarize(MOCK_MOVEMENTS).savings;

    expect(screen.getByText("Ingresos")).toBeInTheDocument();
    expect(screen.getByText("Gastos")).toBeInTheDocument();
    expect(screen.getByText("Ahorro")).toBeInTheDocument();

    // Usamos `formatEuro` (única fuente de verdad del formato, R10) en lugar
    // de duplicar `Intl.NumberFormat` aquí: así el test verifica el formato
    // es-ES real renderizado y no queda acoplado al ICU del runtime.
    //
    // `formatEuro` separa importe y símbolo con un espacio NO separable
    // (U+00A0). El normalizador por defecto de Testing Library trata ese NBSP
    // de forma inconsistente entre el string buscado y el texto del DOM, por
    // lo que la coincidencia exacta falla. Construimos un matcher exacto que
    // normaliza el NBSP ( ) a un espacio normal en AMBOS lados,
    // preservando el formato visual de producción intacto.
    const collapseNbsp = (text: string) => text.replace(/ /g, " ");
    const exactEuro = (value: string) => (content: string) =>
      collapseNbsp(content) === collapseNbsp(value);

    expect(screen.getByText(exactEuro(formatEuro(income)))).toBeInTheDocument();
    expect(
      screen.getByText(exactEuro(formatEuro(expenses))),
    ).toBeInTheDocument();
    expect(
      screen.getByText(exactEuro(formatEuro(savings))),
    ).toBeInTheDocument();
  });
});
