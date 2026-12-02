import { en, type Dictionary } from "./en";
import { es } from "./es";

export type Locale = "EN" | "ES";

export const dictionaries: Record<Locale, Dictionary> = {
  EN: en,
  ES: es,
};

export const DEFAULT_LOCALE: Locale = "EN";

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];

export type { Dictionary };
