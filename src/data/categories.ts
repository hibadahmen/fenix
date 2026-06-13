import type { Category } from "@/types";

/**
 * Catégories racines de la boutique (1 niveau de hiérarchie).
 * Cf. schema.md §1. Ajouter une catégorie = ajouter une entrée ici.
 */
export const categories: Category[] = [
  {
    id: "cat-gifts",
    name: { fr: "Cadeaux", ar: "هدايا", en: "Gifts" },
    slug: "gifts",
    parentId: null,
    isActive: true,
  },
  {
    id: "cat-pins",
    name: { fr: "Pins", ar: "بينز", en: "Pins" },
    slug: "pins",
    parentId: null,
    isActive: true,
  },
  {
    id: "cat-palestine",
    name: {
      fr: "Produits Palestine",
      ar: "منتجات فلسطين",
      en: "Palestine Products",
    },
    slug: "palestine",
    parentId: null,
    isActive: true,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
