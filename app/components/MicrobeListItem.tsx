import type { Microbe } from "../lib/microbes";

interface MicrobeListItemProps {
  microbe: Microbe;
}

const roleStyles: Record<
  Microbe["role"],
  { bg: string; text: string; label: string }
> = {
  beneficial: {
    bg: "bg-emerald-50 dark:bg-emerald-900/40",
    text: "text-emerald-700 dark:text-emerald-300",
    label: "Beneficial",
  },
  neutral: {
    bg: "bg-slate-50 dark:bg-slate-800/60",
    text: "text-slate-700 dark:text-slate-200",
    label: "Neutral",
  },
  pathogenic: {
    bg: "bg-rose-50 dark:bg-rose-900/40",
    text: "text-rose-700 dark:text-rose-300",
    label: "Pathogenic",
  },
};

export function MicrobeListItem({ microbe }: MicrobeListItemProps) {
  const roleStyle = roleStyles[microbe.role];

  return (
    <li className="list-none">
      <article className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white/80 p-4 shadow-sm shadow-zinc-100 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-none">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {microbe.name}
            </h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {microbe.type === "bacteria" ? "Bacteria" : "Fungi"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-sky-600 dark:text-sky-300">
              {microbe.abundance}%
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Relative abundance
            </p>
          </div>
        </div>

        <div
          className={`mt-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${roleStyle.bg} ${roleStyle.text}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              microbe.role === "beneficial"
                ? "bg-emerald-500"
                : microbe.role === "neutral"
                  ? "bg-slate-400"
                  : "bg-rose-500"
            }`}
          />
          <span>{roleStyle.label}</span>
        </div>
      </article>
    </li>
  );
}

