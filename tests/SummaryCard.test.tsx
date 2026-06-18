import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import SummaryCard from "@/src/components/SummaryCard";

describe("SummaryCard", () => {
  it("renders the label and the formatted euro amount", () => {
    render(<SummaryCard label="Ingresos" amount={2175} tone="positive" />);
    expect(screen.getByText("Ingresos")).toBeInTheDocument();
    expect(screen.getByText(/2\.175,00/)).toBeInTheDocument();
    expect(screen.getByText(/€/)).toBeInTheDocument();
  });

  it("applies the positive tone for savings >= 0", () => {
    const { container } = render(
      <SummaryCard label="Ahorro" amount={300} tone="positive" />,
    );
    const card = container.querySelector("[data-tone]");
    expect(card).toHaveAttribute("data-tone", "positive");
    expect(screen.getByText(/300,00/).className).toContain("emerald");
  });

  it("applies the negative tone and sign for negative savings", () => {
    const { container } = render(
      <SummaryCard label="Ahorro" amount={-120} tone="negative" />,
    );
    const card = container.querySelector("[data-tone]");
    expect(card).toHaveAttribute("data-tone", "negative");
    const amount = screen.getByText(/120,00/);
    expect(amount.textContent).toContain("-");
    expect(amount.className).toContain("red");
  });
});
