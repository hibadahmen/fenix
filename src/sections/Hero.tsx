import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

/** Section Hero de l'accueil. */
export function Hero() {
  const t = useTranslations("home");
  const c = useTranslations("common");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-success)] text-white">
      <ScrollReveal variant="fade-up">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-24 text-center lg:px-6">
          <span className="rounded-[var(--radius-pill)] bg-white/15 px-4 py-1 text-sm font-semibold tracking-wide">
            {t("heroKicker")}
          </span>
          <h1 className="font-[var(--font-display)] text-4xl font-extrabold leading-tight sm:text-6xl">
            {t("heroTitle")}
          </h1>
          <p className="max-w-2xl text-lg text-white/85">{t("heroSubtitle")}</p>
          <Link href="/gifts">
            <Button size="lg" variant="secondary">
              {t("heroCta")}
            </Button>
          </Link>
          <p className="mt-2 text-sm font-semibold text-[var(--color-accent)]">
            {c("tagline")}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
