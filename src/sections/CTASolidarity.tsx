import { useTranslations } from "next-intl";
import { site } from "@/data/site";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/** Bandeau CTA Solidarite Palestine  present sur toutes les pages. */
export function CTASolidarity() {
  const t = useTranslations("cta");

  return (
    <section className="bg-[var(--color-success)] text-white">
      <ScrollReveal>
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-16 text-center lg:px-6">
          <span className="text-4xl">🇵🇸</span>
          <h2 className="font-[var(--font-display)] text-3xl font-extrabold sm:text-4xl">
            {t("title")}
          </h2>
          <p className="max-w-xl text-lg text-white/90">{t("subtitle")}</p>
          <a
            href={site.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] bg-white px-8 py-3 font-bold text-[var(--color-success)] transition-transform hover:scale-105 hover:shadow-[var(--shadow-md)]"
          >
            {t("button")}
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
