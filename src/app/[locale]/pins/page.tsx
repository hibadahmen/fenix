import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { CategoryHero } from "@/sections/CategoryHero";
import { CategoryGallery } from "@/sections/CategoryGallery";
import { CTASolidarity } from "@/sections/CTASolidarity";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pins" });
  return { title: `${t("heroTitle")} | Fenix Tunisie`, description: t("heroSubtitle") };
}

export default async function PinsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pins" });

  return (
    <>
      <CategoryHero namespace="pins" gradient="from-violet-700 to-rose-600" />
      <CategoryGallery categoryId="cat-pins" sectionTitle={t("galleryTitle")} sectionSubtitle={t("gallerySubtitle")} />
      <CTASolidarity />
    </>
  );
}
