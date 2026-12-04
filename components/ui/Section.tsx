import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

/** Handwritten label with a little underline swoosh. */
export function Kicker({ children, tone = "mint" }: { children: ReactNode; tone?: "mint" | "blue" | "light" }) {
  const color = tone === "blue" ? "text-electric-deep" : tone === "light" ? "text-mint" : "text-mint-deep";
  return (
    <span className={clsx("inline-flex flex-col items-center font-hand text-[30px] leading-none", color)}>
      {children}
      <svg aria-hidden="true" width="110" height="10" viewBox="0 0 120 10" className="mt-1">
        <path d="M3 7 C 40 1, 80 1, 117 6" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function SectionHeading({
  kicker,
  kickerTone,
  title,
  intro,
  light,
  className,
}: {
  kicker?: string;
  kickerTone?: "mint" | "blue" | "light";
  title: ReactNode;
  intro?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={clsx("mx-auto flex max-w-5xl flex-col items-center gap-4 text-center", className)}>
      {kicker && <Kicker tone={kickerTone}>{kicker}</Kicker>}
      <h2 className={clsx("font-display text-[34px] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[52px]", light ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {intro && <p className={clsx("max-w-xl text-lg leading-relaxed", light ? "text-[#A5B4CB]" : "text-ink-soft")}>{intro}</p>}
    </Reveal>
  );
}

/** Highlighter-marker accent for light backgrounds. */
export function Marker({ children }: { children: ReactNode }) {
  return <span className="whitespace-nowrap rounded-xl bg-mint-soft px-3 [box-decoration-break:clone]">{children}</span>;
}
