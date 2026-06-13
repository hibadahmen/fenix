import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { ReviewsSection } from "@/sections/ReviewsSection";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "reviews" });
  return { title: `${t("pageTitle")} | Fenix Tunisie` };
}

export default async function ReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <ReviewsSection locale={locale as Locale} />
    </div>
  );
}
