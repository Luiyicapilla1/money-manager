// Formato de importes monetarios en euros (es-ES): millar con punto,
// decimal con coma y dos decimales. p. ej. 2175 -> "2.175,00 €".
//
// No dependemos del agrupamiento de `Intl.NumberFormat` porque algunos
// runtimes (Node sin datos ICU completos) caen a un locale de respaldo que
// NO agrupa los miles, produciendo "2175,00 €". Construimos el string de
// forma determinista para garantizar el formato es-ES exigido por R10.

function groupThousands(integerDigits: string): string {
  return integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatEuro(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  const absolute = Math.abs(amount);

  // Dos decimales fijos, redondeo half-up como Intl.
  const fixed = absolute.toFixed(2); // p. ej. "2175.00"
  const [integerPart, decimalPart] = fixed.split(".");

  const grouped = groupThousands(integerPart);

  // Espacio fino no separable (U+00A0) entre cantidad y símbolo, igual que
  // produce Intl.NumberFormat("es-ES", { style: "currency" }).
  return `${sign}${grouped},${decimalPart} €`;
}
