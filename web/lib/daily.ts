import type { Breed } from "./breeds";
import { answerPool } from "./answers";

function fnv1a(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function todayUTC(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function dailyBreed(dateStr: string = todayUTC()): Breed {
  const idx = fnv1a(dateStr) % answerPool.length;
  return answerPool[idx];
}
