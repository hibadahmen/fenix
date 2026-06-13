import type { Review } from "@/types";
import type { Locale } from "@/i18n/routing";

interface ReviewCardProps {
  review: Review;
  locale: Locale;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Note : ${rating}/5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={i < rating ? "text-[var(--color-accent)]" : "text-gray-300"}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

export function ReviewCard({ review, locale }: ReviewCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-[var(--radius-md)] bg-white p-6 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-md)]">
      <StarRating rating={review.rating} />
      <p className="flex-1 text-sm leading-relaxed text-gray-700">
        &ldquo;{review.text[locale]}&rdquo;
      </p>
      <footer className="flex items-center justify-between text-sm">
        <span className="font-semibold text-[var(--foreground)]">{review.author}</span>
        <time className="text-gray-400" dateTime={review.date}>
          {new Date(review.date).toLocaleDateString(locale === "ar" ? "ar-TN" : locale === "en" ? "en-GB" : "fr-FR", {
            year: "numeric",
            month: "long",
          })}
        </time>
      </footer>
    </article>
  );
}
