import { describe, expect, it } from "vitest";

import { formatEuro } from "@/src/lib/format";

describe("formatEuro", () => {
  it("formats with two decimals and the euro symbol in es-ES", () => {
    const result = formatEuro(1234.56);
    expect(result).toMatch(/1\.234,56/);
    expect(result).toContain("€");
  });

  it("always shows two decimals for whole numbers", () => {
    expect(formatEuro(2100)).toMatch(/2\.100,00/);
  });

  it("preserves the negative sign for expenses", () => {
    const result = formatEuro(-850);
    expect(result).toContain("-");
    expect(result).toMatch(/850,00/);
  });
});
