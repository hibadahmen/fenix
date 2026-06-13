import { useTranslations } from "next-intl";
import { reviews, getAverageRating } from "@/data/reviews";
import { ReviewCard } from "@/components/ReviewCard/ReviewCard";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { Locale } from "@/i18n/routing";

interface ReviewsSectionProps {
  limit?: number;
  locale: Locale;
}

export function ReviewsSection({ limit, locale }: ReviewsSectionProps) {
  const t = useTranslations("reviews");
  const displayedReviews = limit ? reviews.slice(0, limit) : reviews;
  const avg = getAverageRating();

  return (
    <section className="bg-[var(--surface)] px-4 py-20 lg:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeader
            title={t("title")}
            subtitle={t("subtitle", { avg, count: reviews.length })}
          />
        </ScrollReveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedReviews.map((review, i) => (
            <ScrollReveal key={review.id} variant="fade-up" delay={i * 80}>
              <ReviewCard review={review} locale={locale} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
