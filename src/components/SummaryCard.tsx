import { formatEuro } from "@/src/lib/format";

interface SummaryCardProps {
  readonly label: string;
  readonly amount: number;
  readonly tone: "neutral" | "positive" | "negative";
}

const TONE_CLASSES: Record<SummaryCardProps["tone"], string> = {
  neutral: "text-zinc-900 dark:text-zinc-100",
  positive: "text-emerald-600 dark:text-emerald-400",
  negative: "text-red-600 dark:text-red-400",
};

export default function SummaryCard({ label, amount, tone }: SummaryCardProps) {
  return (
    <div
      data-tone={tone}
      className="flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >
      <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        {label}
      </span>
      <span className={`text-2xl font-semibold tabular-nums ${TONE_CLASSES[tone]}`}>
        {formatEuro(amount)}
      </span>
    </div>
  );
}
