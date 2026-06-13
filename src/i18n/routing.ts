import { defineRouting } from "next-intl/routing";

/**
 * Configuration centrale de l'internationalisation.
 * Ajouter une langue = ajouter son code ici + le fichier de messages correspondant.
 * Cf. cahierCharge.md §7
 */
export const routing = defineRouting({
  locales: ["fr", "ar", "en"],
  defaultLocale: "fr",
});

export type Locale = (typeof routing.locales)[number];

/** Langues à afficher en RTL (sens droite-à-gauche). */
export const rtlLocales: Locale[] = ["ar"];

export function getDir(locale: Locale): "rtl" | "ltr" {
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}
