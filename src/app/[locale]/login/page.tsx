import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { site } from "@/data/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "login" });
  return { title: `${t("title")} | Fenix Tunisie` };
}

function LoginForm() {
  const t = useTranslations("login");
  const c = useTranslations("common");

  return (
    <section
      className="relative min-h-[calc(100vh-4rem)] bg-cover bg-fixed bg-center"
      style={{ backgroundImage: "linear-gradient(135deg, rgba(137,5,9,0.92) 0%, rgba(1,101,21,0.85) 100%)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-20 lg:px-6">
        <ScrollReveal variant="fade-right" className="hidden flex-1 lg:block">
          <div>
            <h1 className="font-[var(--font-display)] text-5xl font-extrabold leading-tight text-white xl:text-7xl">
              We Stand<br />
              <span className="text-[var(--color-success)]">With</span>{" "}
              <span className="text-[var(--color-accent)]">Palestine</span>
            </h1>
            <p
              className="mt-6 max-w-lg text-lg leading-loose text-white/80"
              dir="rtl"
              lang="ar"
            >
              نحن بحاجة فلسطين أكثر مما هي بحاجتنا. غرسها جذور من الجنة.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-left" delay={200} className="w-full lg:max-w-md">
          <div className="rounded-[var(--radius-md)] border border-white/10 bg-black/80 p-8 shadow-[var(--shadow-lg)] backdrop-blur-sm">
            <h2 className="mb-1 text-2xl font-extrabold text-white">{t("title")}</h2>
            <p className="mb-6 text-white/60">{t("subtitle")}</p>
            <form action="/" method="get">
              <div className="mb-4">
                <label htmlFor="email" className="mb-1 block text-sm font-bold text-white">
                  {t("emailLabel")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="exemple@email.com"
                  className="w-full rounded-[var(--radius-sm)] border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="password" className="mb-1 block text-sm font-bold text-white">
                  {t("passwordLabel")}
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  required
                  placeholder=""
                  className="w-full rounded-[var(--radius-sm)] border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-[var(--color-accent)] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-[var(--radius-sm)] bg-[var(--color-primary)] py-3 font-bold text-white transition-all hover:bg-[var(--color-primary-dark)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]"
              >
                {t("submitLabel")}
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-white/50">{t("socialLabel")}</p>
            <div className="mt-3 flex justify-center gap-4">
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="text-white/60 transition-colors hover:text-[var(--color-accent)]">Facebook</a>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 transition-colors hover:text-[var(--color-accent)]">Instagram</a>
              <a href={`mailto:${site.email}`} className="text-white/60 transition-colors hover:text-[var(--color-accent)]">{c("email")}</a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LoginForm />;
}
