import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Applique la négociation de locale à toutes les routes sauf
  // les fichiers statiques, l'API et les ressources internes Next.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
