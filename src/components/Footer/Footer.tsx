import { useTranslations } from "next-intl";
import { site } from "@/data/site";

/** Pied de page global — défini une seule fois (cf. cahierCharge.md §5.1). */
export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-[var(--color-foreground)] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2 lg:px-6">
        <div>
          <h2 className="mb-3 text-lg font-bold">{t("contact")}</h2>
          <ul className="space-y-1 text-white/80">
            <li>
              <a
                className="transition-colors hover:text-[var(--color-accent)]"
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                className="transition-colors hover:text-[var(--color-accent)]"
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                className="transition-colors hover:text-[var(--color-accent)]"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-lg font-bold">{t("about")}</h2>
          <p className="max-w-md text-white/80">{t("aboutText")}</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-white/60">
        © {year} {site.brandName}. {t("rights")}
      </div>
    </footer>
  );
}
