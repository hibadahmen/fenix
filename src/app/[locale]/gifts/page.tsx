import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { CategoryHero } from "@/sections/CategoryHero";
import { CategoryGallery } from "@/sections/CategoryGallery";
import { CTASolidarity } from "@/sections/CTASolidarity";
import { ReviewsSection } from "@/sections/ReviewsSection";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gifts" });
  return { title: `${t("heroTitle")} | Fenix Tunisie`, description: t("heroSubtitle") };
}

export default async function GiftsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "gifts" });

  return (
    <>
      <CategoryHero namespace="gifts" gradient="from-rose-700 to-amber-600" />
      <CategoryGallery categoryId="cat-gifts" sectionTitle={t("galleryTitle")} sectionSubtitle={t("gallerySubtitle")} />
      <ReviewsSection limit={3} locale={locale as Locale} />
      <CTASolidarity />
    </>
  );
}
