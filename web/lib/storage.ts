const KEY_PREFIX = "doggle:";

export type SavedGame = {
  date: string;
  guesses: string[];
  won: boolean;
};

function key(date: string) {
  return `${KEY_PREFIX}${date}`;
}

export function loadGame(date: string): SavedGame | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key(date));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedGame;
    if (parsed.date !== date) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveGame(game: SavedGame): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key(game.date), JSON.stringify(game));
  } catch {
    /* quota or private mode — ignore */
  }
}
