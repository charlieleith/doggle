import type { StatKey } from "./breeds";

const ALIASES: Partial<Record<StatKey, Record<string, string>>> = {
  Size: {
    "Small-Medium": "Small / Medium",
    "Medium-Large": "Medium / Large",
    "Extra large": "XL",
  },
  Exercise: {
    "Up to 30 minutes per day": "≤30 min/day",
    "Up to 1 hour per day": "≤1 hr/day",
    "More than 2 hours per day": ">2 hrs/day",
  },
  Grooming: {
    "Once a week": "Weekly",
    "More than once a week": ">1× / week",
    "Every day": "Daily",
  },
  "Coat length": {
    "Short & long": "Short / Long",
    "Medium & long": "Medium / Long",
  },
  Lifespan: {
    "Under 10 years": "<10 yrs",
    "Over 10 years": ">10 yrs",
    "Over 12 years": ">12 yrs",
  },
  "Size of home": {
    "Flat/ Apartment": "Flat",
    "Small house": "Small house",
    "Large house": "Large house",
  },
  "Size of garden": {
    "No garden": "None",
    "Small/ medium garden": "Small / Medium",
    "Large garden": "Large",
  },
  "Vulnerable native breed": {
    Yes: "Rare",
    No: "Common",
  },
};

export function statLabel(key: StatKey, raw: string): string {
  return ALIASES[key]?.[raw] ?? raw;
}
