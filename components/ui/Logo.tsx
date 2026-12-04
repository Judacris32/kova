import Link from "next/link";
import clsx from "clsx";

export function KovaMark({ size = 34, tile = "#0B0F1F", className }: { size?: number; tile?: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="16" fill={tile} />
      <rect x="13" y="13" width="8" height="38" rx="4" fill="#20DFA8" />
      <path d="M26 35 L45 16" stroke="#20DFA8" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M33 15.5 H46.5 V29" stroke="#20DFA8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M30.5 37.5 L46 51" stroke="#477BFF" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Logo({ tone = "dark", href = "/", className }: { tone?: "dark" | "light"; href?: string; className?: string }) {
  return (
    <Link
      href={href}
      aria-label="Kova home"
      className={clsx(
        "flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      <KovaMark tile={tone === "light" ? "#141A2E" : "#0B0F1F"} />
      Kova
    </Link>
  );
}
