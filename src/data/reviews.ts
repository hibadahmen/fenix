import type { Locale } from "@/i18n/routing";

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: { fr: string; ar: string; en: string };
  country?: string;
}

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Amira B.",
    rating: 5,
    date: "2024-11-15",
    country: "TN",
    text: {
      fr: "Des cadeaux sublimes, vraiment personnalisés. Ma fille était aux anges !",
      ar: "هدايا رائعة ومخصصة تماما، ابنتي كانت في قمّة سعادتها!",
      en: "Sublime gifts, truly personalized. My daughter was overjoyed!",
    },
  },
  {
    id: "r2",
    author: "Karim D.",
    rating: 5,
    date: "2024-12-01",
    country: "TN",
    text: {
      fr: "Les pins sont de très haute qualité. Je les commande pour toute mon équipe.",
      ar: "البنات ذات جودة عالية جدّا، أطلبها لكل فريقي.",
      en: "Very high quality pins. I order them for my whole team.",
    },
  },
  {
    id: "r3",
    author: "Sonia M.",
    rating: 4,
    date: "2025-01-10",
    country: "FR",
    text: {
      fr: "Le mug personnalisé est parfait. Livraison rapide, emballage soigné.",
      ar: "الكوب المخصص رائع، تسليم سريع وتغليف أنيق.",
      en: "The custom mug is perfect. Fast delivery, careful packaging.",
    },
  },
  {
    id: "r4",
    author: "Youssef T.",
    rating: 5,
    date: "2025-02-14",
    country: "TN",
    text: {
      fr: "Le produit Palestine est magnifique. Fier de le porter, fier de soutenir.",
      ar: "منتج فلسطين رائع، فخور بارتدائه وبدعم القضية.",
      en: "The Palestine product is beautiful. Proud to wear it, proud to support.",
    },
  },
  {
    id: "r5",
    author: "Leila K.",
    rating: 5,
    date: "2025-03-03",
    country: "TN",
    text: {
      fr: "J’ai commandé des carnets pour mon école. Les enfants adorent !",
      ar: "طلبت دفاتر لمدرستي، الأطفال أحبوها كثيرا!",
      en: "I ordered notebooks for my school. The kids love them!",
    },
  },
  {
    id: "r6",
    author: "Omar S.",
    rating: 5,
    date: "2025-04-20",
    country: "TN",
    text: {
      fr: "Service client exceptionnel, produits de grande qualité. Bravo Fenix !",
      ar: "خدمة عملاء متميّزة، منتجات عالية الجودة. أحسنت يا فينيكس!",
      en: "Exceptional customer service, high quality products. Well done Fenix!",
    },
  },
];

export function getAverageRating(): number {
  if (!reviews.length) return 0;
  return Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;
}

export function getLocalizedText(
  review: Review,
  locale: Locale
): string {
  return review.text[locale] ?? review.text.fr;
}
