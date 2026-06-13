import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fenix Tunisie",
  description:
    "Design & impression personnalisés — cadeaux, pins, créations sur mesure.",
};

/**
 * Layout racine minimal. Les balises <html>/<body> avec la bonne locale/dir
 * sont rendues dans le layout localisé src/app/[locale]/layout.tsx.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
