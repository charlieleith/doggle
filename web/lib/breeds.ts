import raw from "@/data/breeds.json";

export type StatKey =
  | "Size"
  | "Exercise"
  | "Size of home"
  | "Grooming"
  | "Coat length"
  | "Sheds"
  | "Lifespan"
  | "Vulnerable native breed"
  | "Town or country"
  | "Size of garden";

export type Breed = {
  url: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  icon_url: string;
  icon_path: string;
  stats: Record<StatKey, string>;
};

export const breeds: Breed[] = raw as Breed[];

export const STAT_KEYS: StatKey[] = [
  "Size",
  "Exercise",
  "Size of home",
  "Grooming",
  "Coat length",
  "Sheds",
  "Lifespan",
  "Vulnerable native breed",
  "Town or country",
  "Size of garden",
];

export const STAT_SHORT: Record<StatKey, string> = {
  "Size": "Size",
  "Exercise": "Exercise",
  "Size of home": "Home",
  "Grooming": "Grooming",
  "Coat length": "Coat",
  "Sheds": "Sheds",
  "Lifespan": "Lifespan",
  "Vulnerable native breed": "Rare",
  "Town or country": "Habitat",
  "Size of garden": "Garden",
};
