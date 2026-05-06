"use client";

import { useState } from "react";
import type { Breed } from "@/lib/breeds";
import { compareBreed } from "@/lib/compare";
import { STAT_KEYS } from "@/lib/breeds";

type Props = {
  date: string;
  guesses: Breed[];
  answer: Breed;
};

function buildShareText(date: string, guesses: Breed[], answer: Breed): string {
  const grid = guesses
    .map((g) => {
      const c = compareBreed(g, answer);
      const cells = [
        c.category.status === "right" ? "🟩" : "🟥",
        ...STAT_KEYS.map((k) => (c.stats[k].status === "right" ? "🟩" : "🟥")),
      ];
      return cells.join("");
    })
    .join("\n");
  return `Doggle ${date} — ${guesses.length}/∞\n${grid}\nhttps://doggle.app`;
}

export function ShareButton({ date, guesses, answer }: Props) {
  const [copied, setCopied] = useState(false);

  async function onShare() {
    const text = buildShareText(date, guesses, answer);
    const canShare =
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function";
    try {
      if (canShare) {
        await navigator.share({ text });
        return;
      }
    } catch {
      /* user cancelled or share unsupported — fall through to clipboard */
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy your result:", text);
    }
  }

  return (
    <button
      type="button"
      onClick={onShare}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98] hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
    >
      {copied ? "Copied!" : "Share result"}
    </button>
  );
}
