import { breeds, STAT_KEYS, type Breed } from "./breeds";

function fingerprint(b: Breed): string {
  return [b.category, ...STAT_KEYS.map((k) => b.stats[k])].join("|");
}

function buildPool(): Breed[] {
  const groups = new Map<string, Breed[]>();
  for (const b of breeds) {
    const fp = fingerprint(b);
    const list = groups.get(fp);
    if (list) list.push(b);
    else groups.set(fp, [b]);
  }
  const reps: Breed[] = [];
  for (const list of groups.values()) {
    list.sort((a, b) => a.name.localeCompare(b.name));
    reps.push(list[0]);
  }
  reps.sort((a, b) => a.slug.localeCompare(b.slug));
  return reps;
}

export const answerPool: Breed[] = buildPool();

export function isStatTwin(guess: Breed, answer: Breed): boolean {
  return (
    guess.slug !== answer.slug && fingerprint(guess) === fingerprint(answer)
  );
}
