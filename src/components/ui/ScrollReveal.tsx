"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Variant = "fade-up" | "fade-in" | "fade-left" | "fade-right" | "zoom-in";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  delay?: number;
  threshold?: number;
  once?: boolean;
}

const variants: Record<Variant, { hidden: string; visible: string }> = {
  "fade-up": { hidden: "opacity-0 translate-y-10", visible: "opacity-100 translate-y-0" },
  "fade-in": { hidden: "opacity-0", visible: "opacity-100" },
  "fade-left": { hidden: "opacity-0 -translate-x-10", visible: "opacity-100 translate-x-0" },
  "fade-right": { hidden: "opacity-0 translate-x-10", visible: "opacity-100 translate-x-0" },
  "zoom-in": { hidden: "opacity-0 scale-95", visible: "opacity-100 scale-100" },
};

/** Wrapper animation au scroll via IntersectionObserver + transitions CSS. Zero dependance. */
export function ScrollReveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  threshold = 0.1,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  const { hidden, visible: visibleClass } = variants[variant];
  return (
    <div
      ref={ref}
      className={cn("transition-all duration-700 ease-out", visible ? visibleClass : hidden, className)}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
