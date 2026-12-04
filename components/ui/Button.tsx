"use client";

import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

type Variant = "mint" | "dark" | "outline" | "outline-light" | "soft";

const base =
  "group inline-flex items-center justify-center gap-3 rounded-full font-semibold transition-colors duration-500 ease-out disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  mint: "bg-mint text-midnight hover:bg-midnight hover:text-mint",
  dark: "bg-midnight text-white hover:bg-mint hover:text-midnight",
  outline: "border-[1.5px] border-midnight text-midnight hover:bg-midnight hover:text-white",
  "outline-light": "border-[1.5px] border-white/80 text-white hover:bg-white hover:text-midnight",
  soft: "bg-electric-ice text-midnight hover:bg-midnight hover:text-white",
};

const badgeTone: Record<Variant, string> = {
  mint: "bg-midnight text-mint group-hover:bg-mint group-hover:text-midnight",
  dark: "bg-mint text-midnight group-hover:bg-midnight group-hover:text-mint",
  outline: "bg-midnight text-white group-hover:bg-white group-hover:text-midnight",
  "outline-light": "bg-white text-midnight group-hover:bg-midnight group-hover:text-white",
  soft: "bg-midnight text-white",
};

function Arrow({ variant }: { variant: Variant }) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 group-hover:rotate-45",
        badgeTone[variant],
      )}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </span>
  );
}

type Common = { variant?: Variant; arrow?: boolean; size?: "md" | "lg"; className?: string; children: ReactNode };

export function ButtonLink({ href, variant = "mint", arrow, size = "lg", className, children, ...rest }: Common & ComponentProps<typeof Link>) {
  return (
    <Link
      href={href}
      className={clsx(base, variants[variant], size === "lg" ? "min-h-14 text-base" : "min-h-11 text-[15px]", arrow ? "py-2 pl-6 pr-2" : "px-6", className)}
      {...rest}
    >
      {children}
      {arrow && <Arrow variant={variant} />}
    </Link>
  );
}

export function Button({ variant = "mint", arrow, size = "lg", className, children, ...rest }: Common & ComponentProps<"button">) {
  return (
    <button
      className={clsx(base, variants[variant], size === "lg" ? "min-h-14 text-base" : "min-h-11 text-[15px]", arrow ? "py-2 pl-6 pr-2" : "px-6", className)}
      {...rest}
    >
      {children}
      {arrow && <Arrow variant={variant} />}
    </button>
  );
}
