import { getProductsByCategory } from "@/data/products";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface CategoryGalleryProps {
  categoryId: string;
  sectionTitle: string;
  sectionSubtitle?: string;
}

/** Galerie filtree par categorie avec animations au scroll. */
export function CategoryGallery({ categoryId, sectionTitle, sectionSubtitle }: CategoryGalleryProps) {
  const products = getProductsByCategory(categoryId);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-6">
      <ScrollReveal>
        <SectionHeader title={sectionTitle} subtitle={sectionSubtitle} />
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
