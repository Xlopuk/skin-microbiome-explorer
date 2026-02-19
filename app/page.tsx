"use client";

import { useMemo, useState } from "react";
import { MICROBES, type Microbe, type MicrobeType } from "./lib/microbes";
import { MicrobeControls } from "./components/MicrobeControls";
import { MicrobeList } from "./components/MicrobeList";

type FilterValue = "all" | MicrobeType;
type SortOrder = "asc" | "desc";

export default function Home() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const filteredAndSortedMicrobes = useMemo<Microbe[]>(() => {
    let items = [...MICROBES];

    if (filter !== "all") {
      items = items.filter((microbe) => microbe.type === filter);
    }

    items.sort((a, b) =>
      sortOrder === "asc"
        ? a.abundance - b.abundance
        : b.abundance - a.abundance,
    );

    return items;
  }, [filter, sortOrder]);

  const totalAbundance = useMemo(
    () =>
      MICROBES.reduce((sum, microbe) => {
        return sum + microbe.abundance;
      }, 0),
    [],
  );

  return (
    <main className="flex min-h-screen flex-col bg-linear-to-b from-sky-50 via-zinc-50 to-white px-4 py-8 font-sans text-zinc-900 dark:from-zinc-950 dark:via-zinc-950 dark:to-black dark:text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <header className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">
            Skin Microbiome Explorer
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
            Microorganism composition
          </h1>
          <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Explore key bacterial and fungal residents of the skin. Filter by
            type, sort by relative abundance, and see their general role in the
            ecosystem.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-start">
          <div className="space-y-3">
            <MicrobeControls
              filter={filter}
              sortOrder={sortOrder}
              onFilterChange={setFilter}
              onSortOrderChange={setSortOrder}
            />

            <MicrobeList microbes={filteredAndSortedMicrobes} />

            {filteredAndSortedMicrobes.length === 0 && (
              <p className="rounded-xl border border-dashed border-zinc-300 bg-white/70 px-4 py-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400">
                No microorganisms match the current filters.
              </p>
            )}
          </div>

          <aside className="space-y-3 rounded-2xl border border-zinc-200 bg-white/80 p-4 text-sm shadow-sm shadow-zinc-100 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-none">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              Snapshot
            </h2>

            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Total relative abundance
                </span>
                <span className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  {totalAbundance}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-sky-50 px-3 py-2 text-sky-900 dark:bg-sky-900/40 dark:text-sky-100">
                  <p className="text-[11px] font-medium uppercase tracking-wide">
                    Bacteria
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    {
                      MICROBES.filter((microbe) => microbe.type === "bacteria")
                        .length
                    }
                  </p>
                </div>
                <div className="rounded-xl bg-violet-50 px-3 py-2 text-violet-900 dark:bg-violet-900/40 dark:text-violet-100">
                  <p className="text-[11px] font-medium uppercase tracking-wide">
                    Fungi
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    {MICROBES.filter((microbe) => microbe.type === "fungi").length}
                  </p>
                </div>
              </div>

              <div className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                <p className="font-medium text-zinc-700 dark:text-zinc-200">
                  Interpretation guide
                </p>
                <ul className="space-y-0.5">
                  <li>Beneficial species support skin barrier and balance.</li>
                  <li>Neutral species are typically harmless co-residents.</li>
                  <li>
                    Pathogenic species can overgrow and contribute to
                    irritation.
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

