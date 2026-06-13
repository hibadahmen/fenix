import { useTranslations } from "next-intl";
import { site } from "@/data/site";

interface CategoryHeroProps {
  namespace: string;
  gradient?: string;
  bgImage?: string;
}

/** Hero reutilisable pour toutes les pages de categorie. */
export function CategoryHero({
  namespace,
  gradient = "from-[var(--color-primary)] to-[var(--color-primary-dark)]",
}: CategoryHeroProps) {
  const t = useTranslations(namespace as Parameters<typeof useTranslations>[0]);

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} text-white`}
    >
      <div className="mx-auto max-w-7xl px-4 py-20 text-center lg:px-6">
        <span className="mb-4 inline-block rounded-[var(--radius-pill)] bg-white/15 px-4 py-1 text-sm font-semibold tracking-wide">
          {t("heroKicker")}
        </span>
        <h1 className="font-[var(--font-display)] text-4xl font-extrabold leading-tight sm:text-6xl">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/85">{t("heroSubtitle")}</p>
        <p className="mt-6 text-sm font-bold text-[var(--color-accent)]">{site.tagline}</p>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08)_0%,transparent_60%)]" />
    </section>
  );
}
