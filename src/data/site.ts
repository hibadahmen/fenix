/**
 * Configuration globale du site (contacts, reseaux, canaux de commande).
 * Editer ici pour changer marque/contacts.
 */
export const site = {
  brandName: "Fenix Tunisie",
  tagline: "We Stand With Palestine",
  email: "fenixtunisie1219@gmail.com",
  social: {
    facebook: "https://www.facebook.com/fenixtn",
    instagram: "https://www.instagram.com/fenix.tunisie",
  },
  /** Canal de commande par defaut. */
  orderChannel: {
    type: "facebook" as const,
    url: "https://www.facebook.com/fenixtn",
  },
} as const;
