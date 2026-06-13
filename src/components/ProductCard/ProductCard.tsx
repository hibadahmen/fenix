import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Product } from "@/types";
import type { Locale } from "@/i18n/routing";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

/**
 * Carte produit réutilisable, alimentée par les données typées.
 * Cf. cahierCharge.md §5.1 / schema.md §2-§3.
 */
export function ProductCard({ product }: ProductCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("common");

  const name = product.name[locale];
  const description = product.description[locale];
  const cover = product.images[0];
  const fromPrice = Math.min(...product.variants.map((v) => v.price));

  return (
    <article className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] bg-white shadow-[var(--shadow-md)] transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--surface)]">
        {cover ? (
          <Image
            src={cover}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        {product.isCustomizable ? (
          <span className="absolute start-3 top-3 rounded-[var(--radius-pill)] bg-[var(--color-accent)] px-3 py-1 text-xs font-bold text-black">
            ★
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 text-center">
        <h3 className="text-lg font-bold">{name}</h3>
        <p className="mt-2 flex-1 text-sm text-black/60">{description}</p>
        <p className="mt-3 font-bold text-[var(--color-primary)]">
          {fromPrice} DT
        </p>
        <a
          href={site.orderChannel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4"
        >
          <Button className="w-full">{t("orderNow")}</Button>
        </a>
      </div>
    </article>
  );
}
