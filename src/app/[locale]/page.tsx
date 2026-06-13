import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/sections/Hero";
import { ProductGallery } from "@/sections/ProductGallery";

/**
 * Page d'accueil = simple assemblage de sections (cf. cahierCharge.md §3.3).
 * Aucun style ni contenu en dur ici.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ProductGallery />
    </>
  );
}
