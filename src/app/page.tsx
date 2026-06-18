import MovementsTable from "@/src/components/MovementsTable";
import SummaryCard from "@/src/components/SummaryCard";
import { MOCK_MOVEMENTS, MOCK_PERIOD, summarize } from "@/src/lib/movements";

const MONTH_NAMES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export default function Home() {
  const summary = summarize(MOCK_MOVEMENTS);
  const monthName = MONTH_NAMES[MOCK_PERIOD.month - 1];
  const period = `${monthName} ${MOCK_PERIOD.year}`;
  const savingsTone = summary.savings < 0 ? "negative" : "positive";

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Money Manager
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">
          Resumen de {period}
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard label="Ingresos" amount={summary.income} tone="positive" />
        <SummaryCard label="Gastos" amount={summary.expenses} tone="negative" />
        <SummaryCard
          label="Ahorro"
          amount={summary.savings}
          tone={savingsTone}
        />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">
          Movimientos
        </h2>
        <MovementsTable movements={MOCK_MOVEMENTS} />
      </section>
    </main>
  );
}
