import type { MicrobeType } from "../lib/microbes";
import { Button } from "./ui/Button";

type FilterValue = "all" | MicrobeType;
type SortOrder = "asc" | "desc";

interface MicrobeControlsProps {
  filter: FilterValue;
  sortOrder: SortOrder;
  onFilterChange: (value: FilterValue) => void;
  onSortOrderChange: (value: SortOrder) => void;
}

export function MicrobeControls({
  filter,
  sortOrder,
  onFilterChange,
  onSortOrderChange,
}: MicrobeControlsProps) {
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white/80 p-3 text-sm shadow-sm shadow-zinc-100 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-none sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Filter
        </span>
        <div className="inline-flex overflow-hidden rounded-full border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
          <Button active={filter === "all"} onClick={() => onFilterChange("all")}>
            All
          </Button>
          <Button
            active={filter === "bacteria"}
            onClick={() => onFilterChange("bacteria")}
          >
            Bacteria
          </Button>
          <Button active={filter === "fungi"} onClick={() => onFilterChange("fungi")}>
            Fungi
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Sort by abundance
        </span>
        <div className="inline-flex overflow-hidden rounded-full border border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
          <Button
            active={sortOrder === "desc"}
            onClick={() => onSortOrderChange("desc")}
          >
            High → Low
          </Button>
          <Button active={sortOrder === "asc"} onClick={() => onSortOrderChange("asc")}>
            Low → High
          </Button>
        </div>
      </div>
    </section>
  );
}

