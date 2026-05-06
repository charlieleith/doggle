"use client";

import { useEffect, useMemo, useState } from "react";
import { breeds, type Breed } from "@/lib/breeds";
import { dailyBreed, todayUTC } from "@/lib/daily";
import { compareBreed } from "@/lib/compare";
import { isStatTwin } from "@/lib/answers";
import { loadGame, saveGame } from "@/lib/storage";
import { SearchBar } from "./SearchBar";
import { GuessRow } from "./GuessRow";
import { ShareButton } from "./ShareButton";

const bySlug = new Map(breeds.map((b) => [b.slug, b]));

export function GameBoard() {
  const [date, setDate] = useState<string | null>(null);
  const [guessSlugs, setGuessSlugs] = useState<string[]>([]);

  const answer: Breed | null = useMemo(
    () => (date ? dailyBreed(date) : null),
    [date],
  );

  useEffect(() => {
    const today = todayUTC();
    setDate(today);
    const saved = loadGame(today);
    if (saved) setGuessSlugs(saved.guesses);
  }, []);

  useEffect(() => {
    if (!date || !answer) return;
    saveGame({
      date,
      guesses: guessSlugs,
      won: guessSlugs.length > 0 && guessSlugs[guessSlugs.length - 1] === answer.slug,
    });
  }, [date, answer, guessSlugs]);

  const guesses = useMemo(
    () =>
      guessSlugs
        .map((s) => bySlug.get(s))
        .filter((b): b is Breed => Boolean(b)),
    [guessSlugs],
  );

  const guessed = useMemo(() => new Set(guessSlugs), [guessSlugs]);
  const won =
    answer != null &&
    guessSlugs.length > 0 &&
    guessSlugs[guessSlugs.length - 1] === answer.slug;

  function handlePick(b: Breed) {
    if (won || guessed.has(b.slug)) return;
    setGuessSlugs((g) => [...g, b.slug]);
  }

  if (!date || !answer) {
    return (
      <div className="py-10 text-center text-sm text-stone-500">Loading…</div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <SearchBar
        breeds={breeds}
        guessed={guessed}
        onPick={handlePick}
        disabled={won}
      />

      {won && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-900 dark:border-emerald-700/60 dark:bg-emerald-900/30 dark:text-emerald-100">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/icons/${answer.slug}.jpg`}
              alt={answer.name}
              className="h-16 w-16 shrink-0 rounded-lg object-cover"
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <div className="text-sm">
                You got it in{" "}
                <span className="font-semibold">{guessSlugs.length}</span>{" "}
                {guessSlugs.length === 1 ? "guess" : "guesses"}.
              </div>
              <div className="truncate text-lg font-semibold">{answer.name}</div>
              <div className="truncate text-xs opacity-80">{answer.tagline}</div>
            </div>
          </div>
          <div className="mt-3 flex justify-end">
            <ShareButton date={date} guesses={guesses} answer={answer} />
          </div>
        </div>
      )}

      {guesses.length > 0 ? (
        <div className="flex flex-col gap-2">
          {guesses
            .map((g) => ({
              g,
              c: compareBreed(g, answer),
              twin: isStatTwin(g, answer),
            }))
            .reverse()
            .map(({ g, c, twin }) => (
              <GuessRow key={g.slug} guess={g} compare={c} statTwin={twin} />
            ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-stone-300 p-4 text-center text-sm text-stone-500 dark:border-stone-700 dark:text-stone-400">
          Search a breed above to start guessing. Green means a match, red means
          no match. Arrows point toward the answer for size, exercise, lifespan,
          coat, grooming, home, and garden.
        </p>
      )}

      <footer className="pt-2 text-center text-[11px] text-stone-400">
        Puzzle for {date} (UTC) · {breeds.length} breeds
      </footer>
    </div>
  );
}
