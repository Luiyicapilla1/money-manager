import { formatEuro } from "@/src/lib/format";
import type { Movement } from "@/src/lib/movements";

interface MovementsTableProps {
  readonly movements: readonly Movement[];
}

export default function MovementsTable({ movements }: MovementsTableProps) {
  if (movements.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        No hay movimientos este mes
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
          <tr>
            <th className="px-4 py-3 font-medium">Concepto</th>
            <th className="px-4 py-3 font-medium">Categoría</th>
            <th className="px-4 py-3 font-medium">Fecha</th>
            <th className="px-4 py-3 text-right font-medium">Importe</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((movement) => {
            const isExpense = movement.amount < 0;
            const amountClass = isExpense
              ? "text-red-600 dark:text-red-400"
              : "text-emerald-600 dark:text-emerald-400";
            return (
              <tr
                key={movement.id}
                className="border-t border-zinc-100 dark:border-zinc-800"
              >
                <td className="px-4 py-3 text-zinc-900 dark:text-zinc-100">
                  {movement.concept}
                </td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                  {movement.category}
                </td>
                <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">
                  {movement.date}
                </td>
                <td
                  data-kind={isExpense ? "expense" : "income"}
                  className={`px-4 py-3 text-right font-medium tabular-nums ${amountClass}`}
                >
                  {formatEuro(movement.amount)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
