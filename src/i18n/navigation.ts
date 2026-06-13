import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/**
 * Wrappers de navigation conscients de la locale.
 * Utiliser ces helpers (et non ceux de next/link) dans les composants.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
