"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { cn } from "@/lib/cn";

/** Barre de navigation globale — définie une seule fois (cf. cahierCharge.md §5.1). */
export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur shadow-[var(--shadow-md)]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link
          href="/"
          className="font-[var(--font-display)] text-xl font-extrabold text-white"
        >
          {site.brandName}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
          className="rounded p-2 text-white lg:hidden"
        >
          <span className="block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
          <span className="mt-1.5 block h-0.5 w-6 bg-white" />
        </button>

        <div
          className={cn(
            "absolute left-0 right-0 top-full flex-col gap-2 bg-black/95 p-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:bg-transparent lg:p-0",
            open ? "flex" : "hidden lg:flex"
          )}
        >
          <ul className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-5">
            {mainNav.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block py-1 text-base transition-colors hover:text-[var(--color-accent)]",
                      active ? "text-[var(--color-accent)]" : "text-white"
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 lg:mt-0">
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </header>
  );
}
