import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "start";
  className?: string;
}

/** En-tête de section réutilisable (titre + sous-titre). */
export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10",
        align === "center" ? "text-center" : "text-start",
        className
      )}
    >
      <h2 className="font-[var(--font-display)] text-3xl font-extrabold sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base text-black/60">{subtitle}</p>
      ) : null}
    </div>
  );
}
