"use client";

import type { Breed } from "@/lib/breeds";
import { STAT_KEYS, STAT_SHORT, type StatKey } from "@/lib/breeds";
import type { GuessCompare } from "@/lib/compare";
import { statLabel } from "@/lib/labels";

type Props = {
  guess: Breed;
  compare: GuessCompare;
  statTwin?: boolean;
};

function cellColor(status: "right" | "wrong"): string {
  return status === "right"
    ? "bg-emerald-600 text-white"
    : "bg-red-600 text-white";
}

function ArrowGlyph({ arrow }: { arrow: "up" | "down" | null }) {
  if (!arrow) return null;
  return (
    <span aria-hidden className="ml-1 inline-block leading-none">
      {arrow === "up" ? "▲" : "▼"}
    </span>
  );
}

export function GuessRow({ guess, compare, statTwin }: Props) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-sm dark:border-stone-700 dark:bg-stone-900">
      <div className="mb-2 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/icons/${guess.slug}.jpg`}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-12 w-12 shrink-0 rounded-lg bg-stone-100 object-cover dark:bg-stone-800"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
            {guess.name}
          </div>
          <div
            className={`mt-1 inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ${cellColor(
              compare.category.status,
            )}`}
          >
            {compare.category.value}
          </div>
        </div>
        {compare.correct ? (
          <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
            Correct!
          </span>
        ) : statTwin ? (
          <span
            className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
            title="This breed has identical stats to the answer but is not it. Keep guessing!"
          >
            Stat twin
          </span>
        ) : null}
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {STAT_KEYS.map((k: StatKey) => {
          const c = compare.stats[k];
          const label = statLabel(k, c.value);
          return (
            <div
              key={k}
              className={`flex flex-col items-start rounded-md px-2 py-1.5 text-[11px] leading-tight ${cellColor(
                c.status,
              )}`}
              title={`${k}: ${c.value}`}
            >
              <span className="opacity-80">{STAT_SHORT[k]}</span>
              <span className="flex items-center font-medium">
                <span className="truncate">{label}</span>
                <ArrowGlyph arrow={c.arrow} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
