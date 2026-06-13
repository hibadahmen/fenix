import type { NavLink } from "@/types";

/**
 * Structure du menu principal.
 * Ajouter un lien = ajouter une entrée ici (libellé via i18n `nav.<key>`).
 */
export const mainNav: NavLink[] = [
  { key: "home", href: "/" },
  { key: "gifts", href: "/gifts" },
  { key: "pins", href: "/pins" },
  { key: "palestine", href: "/palestine" },
  { key: "reviews", href: "/reviews" },
  { key: "login", href: "/login" },
];
