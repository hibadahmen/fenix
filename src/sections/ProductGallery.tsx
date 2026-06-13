import { useTranslations } from "next-intl";
import { products } from "@/data/products";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/** Galerie produits  organisme assemble, alimente par les donnees. */
export function ProductGallery() {
  const t = useTranslations("home");

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <ScrollReveal>
        <SectionHeader
          title={t("galleryTitle")}
          subtitle={t("gallerySubtitle")}
        />
      </ScrollReveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <ScrollReveal key={product.id} variant="zoom-in" delay={index * 80}>
            <ProductCard product={product} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
