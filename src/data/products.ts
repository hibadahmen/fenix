import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "gift-mug-01",
    slug: "mug-personnalise",
    categoryId: "cat-gifts",
    images: ["/products/mug-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Mug personnalisé", ar: "كوب مخصص", en: "Custom Mug" },
    description: { fr: "Rendez chaque café unique — tasse et soucoupe à votre image.", ar: "اجعل كل كوب فريدا — بصمتك.", en: "Make every coffee unique — cup with your design." },
    variants: [
    { id: "gift-mug-01-v1", sku: "GIFT-MUG-01-V1", price: 18, stockQuantity: null, attributes: {}, isActive: true }
    ],
  },
  {
    id: "gift-bottle-01",
    slug: "gourde-personnalisee",
    categoryId: "cat-gifts",
    images: ["/products/bottle-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Gourde personnalisée", ar: "قارورة مخصصة", en: "Custom Water Bottle" },
    description: { fr: "Une gourde à votre image — nom ou logo.", ar: "قارورة باسمك أو شعارك.", en: "A bottle — personalized with your name or logo." },
    variants: [
    { id: "gift-bottle-01-v1", sku: "GIFT-BOTTLE-01-V1", price: 22, stockQuantity: null, attributes: {}, isActive: true }
    ],
  },
  {
    id: "gift-notebook-01",
    slug: "carnet-personnalise",
    categoryId: "cat-gifts",
    images: ["/products/notebook-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Carnet personnalisé", ar: "دفتر مخصص", en: "Custom Notebook" },
    description: { fr: "Un carnet élégant — couverture personnalisée.", ar: "دفتر أنيق — غلاف مخصص.", en: "An elegant notebook — custom cover." },
    variants: [
    { id: "gift-notebook-01-v1", sku: "GIFT-NOTEBOOK-01-V1", price: 15, stockQuantity: null, attributes: {}, isActive: true }
    ],
  },
  {
    id: "gift-keychain-01",
    slug: "porte-cles-personnalise",
    categoryId: "cat-gifts",
    images: ["/products/keychain-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Porte-clés personnalisé", ar: "سلسلة مفاتيح", en: "Custom Keychain" },
    description: { fr: "Petit mais précieux — photo ou message.", ar: "صغير وثمين — بصورتك.", en: "Small but precious — your photo or message." },
    variants: [
    { id: "gift-keychain-01-v1", sku: "GIFT-KEYCHAIN-01-V1", price: 10, stockQuantity: null, attributes: {}, isActive: true }
    ],
  },
  {
    id: "gift-box-01",
    slug: "coffret-cadeau",
    categoryId: "cat-gifts",
    images: ["/products/giftbox-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Coffret cadeau", ar: "علبة هدية", en: "Gift Box" },
    description: { fr: "Un coffret complet — mug, carnet et porte-clés.", ar: "مجموعة متكاملة — كوب ودفتر.", en: "A complete set — mug, notebook and keychain." },
    variants: [
    { id: "gift-box-01-v1", sku: "GIFT-BOX-01-V1", price: 45, stockQuantity: null, attributes: {}, isActive: true }
    ],
  },
  {
    id: "pin-school-01",
    slug: "pins-ecole",
    categoryId: "cat-pins",
    images: ["/products/pin-school-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Pin’s école", ar: "باج مدرسة", en: "School Pin" },
    description: { fr: "Logo de votre école en pin’s — souvenir inégalé.", ar: "شعار مدرستك — ذكرى لا تُنسى.", en: "Your school logo as a pin — unmatched keepsake." },
    variants: [{ id: "pin-school-01-v1", sku: "PIN-SCHOOL-01-V1", price: 8, stockQuantity: null, attributes: {}, isActive: true }],
  },
  {
    id: "pin-photo-01",
    slug: "pins-photo",
    categoryId: "cat-pins",
    images: ["/products/pin-photo-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Pin’s photo", ar: "باج صورة", en: "Photo Pin" },
    description: { fr: "Votre photo préférée en pin’s — portez vos souvenirs.", ar: "صورتك المفضلة — احمل ذكرياتك.", en: "Your favorite photo as a pin — wear your memories." },
    variants: [{ id: "pin-photo-01-v1", sku: "PIN-PHOTO-01-V1", price: 8, stockQuantity: null, attributes: {}, isActive: true }],
  },
  {
    id: "pin-quote-01",
    slug: "pins-citation",
    categoryId: "cat-pins",
    images: ["/products/pin-quote-01.jpg"],
    isCustomizable: true,
    isActive: true,
    name: { fr: "Pin’s citation", ar: "باج اقتباس", en: "Quote Pin" },
    description: { fr: "Une citation qui vous inspire — gravée sur un pin’s.", ar: "اقتباس يلهمك — محفور على باج.", en: "An inspiring quote — engraved on a unique pin." },
    variants: [{ id: "pin-quote-01-v1", sku: "PIN-QUOTE-01-V1", price: 8, stockQuantity: null, attributes: {}, isActive: true }],
  },
  {
    id: "pin-honor-01",
    slug: "pins-merite",
    categoryId: "cat-pins",
    images: ["/products/pin-honor-01.jpg"],
    isCustomizable: false,
    isActive: true,
    name: { fr: "Pin’s mérite", ar: "باج التقدير", en: "Merit Pin" },
    description: { fr: "En l’honneur du mérite Tunisien — symbole de dévouement.", ar: "تكريماً للتميز التونسي — رمز التفاني.", en: "Honoring Tunisian merit — a symbol of dedication." },
    variants: [{ id: "pin-honor-01-v1", sku: "PIN-HONOR-01-V1", price: 12, stockQuantity: null, attributes: {}, isActive: true }],
  },
  {
    id: "pal-pin-01",
    slug: "pin-palestine",
    categoryId: "cat-palestine",
    images: ["/products/pal-pin-01.jpg"],
    isCustomizable: false,
    isActive: true,
    name: { fr: "Pin’s Palestine", ar: "باج فلسطين", en: "Palestine Pin" },
    description: { fr: "Portez la cause — pin’s drapeau palestinien.", ar: "احمل القضية — باج علم فلسطين.", en: "Carry the cause — Palestinian flag pin." },
    variants: [{ id: "pal-pin-01-v1", sku: "PAL-PIN-01-V1", price: 8, stockQuantity: null, attributes: {}, isActive: true }],
  },
  {
    id: "pal-bracelet-01",
    slug: "bracelet-palestine",
    categoryId: "cat-palestine",
    images: ["/products/pal-bracelet-01.jpg"],
    isCustomizable: false,
    isActive: true,
    name: { fr: "Bracelet Palestine", ar: "سوار فلسطين", en: "Palestine Bracelet" },
    description: { fr: "Un bracelet aux couleurs de la Palestine — symbole de solidarité.", ar: "سوار بألوان فلسطين — رمز التضامن.", en: "A bracelet in Palestinian colors — symbol of solidarity." },
    variants: [{ id: "pal-bracelet-01-v1", sku: "PAL-BRACELET-01-V1", price: 12, stockQuantity: null, attributes: {}, isActive: true }],
  },
  {
    id: "pal-mug-01",
    slug: "mug-palestine",
    categoryId: "cat-palestine",
    images: ["/products/pal-mug-01.jpg"],
    isCustomizable: false,
    isActive: true,
    name: { fr: "Mug Palestine", ar: "كوب فلسطين", en: "Palestine Mug" },
    description: { fr: "Mug aux couleurs de la Palestine — un café solidaire.", ar: "كوب بألوان فلسطين — قهوة تضامن.", en: "Palestine-colored mug — a solidarity coffee." },
    variants: [{ id: "pal-mug-01-v1", sku: "PAL-MUG-01-V1", price: 18, stockQuantity: null, attributes: {}, isActive: true }],
  },
  {
    id: "pal-keychain-01",
    slug: "porte-cles-palestine",
    categoryId: "cat-palestine",
    images: ["/products/pal-keychain-01.jpg"],
    isCustomizable: false,
    isActive: true,
    name: { fr: "Porte-clés Palestine", ar: "سلسلة مفاتيح فلسطين", en: "Palestine Keychain" },
    description: { fr: "Porte-clés carte de Palestine — portez-la partout.", ar: "سلسلة خريطة فلسطين — احملها معك دائما.", en: "Palestine map keychain — carry it with you everywhere." },
    variants: [{ id: "pal-keychain-01-v1", sku: "PAL-KEYCHAIN-01-V1", price: 10, stockQuantity: null, attributes: {}, isActive: true }],
  },
];

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isCustomizable);
}
