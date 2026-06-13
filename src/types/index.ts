/**
 * Types partagés du domaine Fenix.
 * Alignés sur schema.md (contrat de données). Avant migration CMS/DB,
 * ces types servent de source de vérité pour les données locales.
 */

import type { Locale } from "@/i18n/routing";

/** Champ de texte multilingue { fr, ar, en }. Cf. schema.md §0. */
export type Localized = Record<Locale, string>;

/** Catégorie hiérarchique (1 niveau). Cf. schema.md §1. */
export interface Category {
  id: string;
  name: Localized;
  slug: string;
  parentId: string | null;
  image?: string;
  isActive: boolean;
}

/** Variante vendable d'un produit (SKU). Cf. schema.md §3. */
export interface ProductVariant {
  id: string;
  sku: string;
  /** Prix en TND. */
  price: number;
  /** Prix barré (soldes), optionnel. */
  compareAtPrice?: number;
  /** null = produit sur commande (pas de gestion de stock). */
  stockQuantity: number | null;
  attributes: Record<string, string>;
  isActive: boolean;
}

/** Fiche catalogue. Cf. schema.md §2. */
export interface Product {
  id: string;
  name: Localized;
  description: Localized;
  slug: string;
  categoryId: string;
  images: string[];
  isCustomizable: boolean;
  customizationGuide?: Localized;
  isActive: boolean;
  variants: ProductVariant[];
}

/** Avis client (prévu cahierCharge.md §8). */
export interface Review {
  id: string;
  author: string;
  rating: number;
  text: Localized;
  date: string;
  avatar?: string;
}

/** Lien de navigation. */
export interface NavLink {
  key: string;
  href: string;
}
