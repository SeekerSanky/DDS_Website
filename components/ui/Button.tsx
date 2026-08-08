import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

/**
 * Primary is filled with a colour taken from the logo — which one depends on
 * the theme, and both are resolved through the `cta-*` tokens.
 *
 * On ivory it is the logo's teal. Brass on ivory measures 3.71:1 and white on
 * brass 3.96:1 — both fail AA for button labels — while teal gives 15.71:1.
 *
 * On the dark page teal IS the background, so the fill inverts to the logo's
 * gold with a teal label (7.90:1 — AAA). That makes the primary action the
 * single brightest element on a dark page, which is exactly the job.
 *
 * Outline and ghost follow the accent token, which is brass-deep on ivory and
 * gold on teal — AA-safe in both.
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-cta-bg text-cta-ink hover:bg-cta-bg-hover border border-transparent shadow-xs",
  outline:
    "border border-ink/25 text-ink hover:border-accent hover:text-accent",
  ghost: "text-ink hover:text-accent border border-transparent",
};

const sizes: Record<Size, string> = {
  // min-h-11 = 44px — the minimum accessible touch target
  md: "min-h-11 px-6 py-3 text-sm",
  lg: "min-h-13 px-9 py-4 text-base",
};

/*
 * The same small-caps voice as the nav and the eyebrows — weight 500, 0.14em
 * tracking — but spelled out rather than using `label-caps`, because the size
 * variants below own the font-size and the utility would fight them for it.
 */
const base =
  "inline-flex items-center justify-center gap-2 cursor-pointer rounded-xs " +
  "font-body font-medium tracking-[0.14em] uppercase " +
  "transition-colors duration-200 ease-[var(--ease-calm)] " +
  "disabled:cursor-not-allowed disabled:opacity-50";

interface StyleProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: Omit<StyleProps, "children">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: StyleProps & ComponentProps<"button">) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}

/** Internal navigation. Use `ExternalButtonLink` for WhatsApp/Instagram. */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  href,
  ...props
}: StyleProps & ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </Link>
  );
}

export function ExternalButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: StyleProps & ComponentProps<"a">) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </a>
  );
}
