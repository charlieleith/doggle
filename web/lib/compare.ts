import type { Breed, StatKey } from "./breeds";

export type Status = "right" | "wrong";
export type Arrow = "up" | "down" | null;

export type StatCompare = {
  value: string;
  status: Status;
  arrow: Arrow;
};

export type CategoryCompare = { value: string; status: Status };

export type GuessCompare = {
  category: CategoryCompare;
  stats: Record<StatKey, StatCompare>;
  correct: boolean;
};

const ORDINAL: Partial<Record<StatKey, Record<string, number>>> = {
  Size: {
    Small: 1,
    "Small-Medium": 1.5,
    Medium: 2,
    "Medium-Large": 2.5,
    Large: 3,
    "Extra large": 4,
  },
  Exercise: {
    "Up to 30 minutes per day": 1,
    "Up to 1 hour per day": 2,
    "More than 2 hours per day": 3,
  },
  Grooming: {
    "Once a week": 1,
    "More than once a week": 2,
    "Every day": 3,
  },
  "Coat length": {
    Short: 1,
    "Short & long": 1.5,
    Medium: 2,
    "Medium & long": 2.5,
    Long: 3,
  },
  Lifespan: {
    "Under 10 years": 1,
    "Over 10 years": 2,
    "Over 12 years": 3,
  },
  "Size of home": {
    "Flat/ Apartment": 1,
    "Small house": 2,
    "Large house": 3,
  },
  "Size of garden": {
    "No garden": 1,
    "Small/ medium garden": 2,
    "Large garden": 3,
  },
};

function compareStat(field: StatKey, guess: string, answer: string): StatCompare {
  if (guess === answer) return { value: guess, status: "right", arrow: null };
  const ranks = ORDINAL[field];
  if (ranks) {
    const g = ranks[guess];
    const a = ranks[answer];
    if (g != null && a != null && g !== a) {
      return { value: guess, status: "wrong", arrow: g < a ? "up" : "down" };
    }
  }
  return { value: guess, status: "wrong", arrow: null };
}

export function compareBreed(guess: Breed, answer: Breed): GuessCompare {
  const statKeys = Object.keys(answer.stats) as StatKey[];
  const stats = {} as Record<StatKey, StatCompare>;
  for (const k of statKeys) {
    stats[k] = compareStat(k, guess.stats[k], answer.stats[k]);
  }
  return {
    category: {
      value: guess.category,
      status: guess.category === answer.category ? "right" : "wrong",
    },
    stats,
    correct: guess.slug === answer.slug,
  };
}
