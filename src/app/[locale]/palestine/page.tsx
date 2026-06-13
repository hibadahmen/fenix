import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { CategoryHero } from "@/sections/CategoryHero";
import { CategoryGallery } from "@/sections/CategoryGallery";
import { CTASolidarity } from "@/sections/CTASolidarity";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "palestine" });
  return { title: `${t("heroTitle")} | Fenix Tunisie`, description: t("heroSubtitle") };
}

export default async function PalestinePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "palestine" });

  return (
    <>
      <CategoryHero namespace="palestine" gradient="from-[var(--color-success)] to-emerald-800" />
      <CategoryGallery categoryId="cat-palestine" sectionTitle={t("galleryTitle")} sectionSubtitle={t("gallerySubtitle")} />
      <CTASolidarity />
    </>
  );
}
