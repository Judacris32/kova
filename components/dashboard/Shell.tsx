"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Logo } from "@/components/ui/Logo";

export type NavItem = { label: string; href: string; icon: string };

export const NAV: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" },
  { label: "Wallets", href: "/dashboard/wallets", icon: "M3 7a2 2 0 0 1 2-2h14v14H5a2 2 0 0 1-2-2z M16 12h2" },
  { label: "Send money", href: "/dashboard/send", icon: "M7 17 17 7M8 7h9v9" },
  { label: "Convert", href: "/dashboard/convert", icon: "M7 7h11l-3-3M17 17H6l3 3" },
  { label: "Invoices", href: "/dashboard/invoices", icon: "M6 3h9l4 4v14H6z M9 12h6 M9 16h4" },
  { label: "Cards", href: "/dashboard/cards", icon: "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z M2 10h20" },
  { label: "Transactions", href: "/dashboard/transactions", icon: "M4 6h16 M4 12h16 M4 18h10" },
  { label: "Settings", href: "/dashboard/settings", icon: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" },
];

const MOBILE = ["/dashboard", "/dashboard/wallets", "/dashboard/send", "/dashboard/cards"];

export function Icon({ d, size = 20, className }: { d: string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function DashboardShell({ name, email, children }: { name: string; email: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);
  const [more, setMore] = useState(false);

  useEffect(() => setMore(false), [pathname]);
  const isActive = (href: string) => (href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href));

  async function logout() {
    setLeaving(true);
    await fetch("/api/auth/session", { method: "DELETE" });
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-cloud lg:flex">
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col gap-8 bg-midnight px-4 py-7 text-mist lg:flex">
        <Logo tone="light" className="px-2" />
        <nav aria-label="Dashboard" className="flex flex-col gap-1 text-[15px] font-medium">
          {NAV.map((n) => {
            const active = isActive(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "flex items-center gap-3 rounded-2xl px-3.5 py-3 transition-colors duration-300",
                  active ? "bg-midnight-800 text-white" : "hover:bg-midnight-800/60 hover:text-white",
                )}
              >
                <Icon d={n.icon} className={active ? "text-mint" : ""} />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <div className="rounded-[18px] bg-midnight-800 p-4">
            <b className="text-[15px] text-white">Verify your identity</b>
            <p className="mt-1 text-[13px] leading-snug">Unlock withdrawals and higher limits.</p>
            <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-midnight-700">
              <span className="block h-full w-2/3 bg-mint" />
            </span>
            <span className="mt-2 block text-[13px] font-semibold text-mint">2 of 3 steps done</span>
          </div>
          <div className="flex items-center gap-3 rounded-[18px] px-2 py-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-soft font-bold text-mint-deep">{initials(name)}</span>
            <span className="flex min-w-0 flex-1 flex-col">
              <b className="truncate text-sm text-white">{name}</b>
              <span className="truncate text-xs">{email}</span>
            </span>
            <button
              onClick={logout}
              disabled={leaving}
              aria-label="Log out"
              title="Log out"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-mist transition-colors hover:bg-midnight-800 hover:text-mint"
            >
              <Icon d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-24 lg:pb-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-cloud/90 px-5 py-3 backdrop-blur-xl lg:hidden">
          <Logo href="/dashboard" />
          <Link href="/dashboard/settings" aria-label="Your profile" className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint-soft font-bold text-mint-deep">
            {initials(name)}
          </Link>
        </header>
        <main className="flex-1 px-5 py-6 sm:px-8 lg:px-10 lg:py-8">{children}</main>
      </div>

      <nav aria-label="Dashboard" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-midnight-700 bg-midnight px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 lg:hidden">
        {NAV.filter((n) => MOBILE.includes(n.href)).map((n) => {
          const active = isActive(n.href) && !more;
          const label = n.label === "Send money" ? "Send" : n.label === "Overview" ? "Home" : n.label;
          return (
            <Link key={n.href} href={n.href} aria-current={active ? "page" : undefined} className={clsx("flex flex-col items-center gap-1 py-1.5 text-[11px] font-medium transition-colors", active ? "text-mint" : "text-mist hover:text-white")}>
              <Icon d={n.icon} size={22} />
              {label}
            </Link>
          );
        })}
        <button
          onClick={() => setMore((m) => !m)}
          aria-expanded={more}
          aria-controls="more-sheet"
          className={clsx(
            "flex flex-col items-center gap-1 py-1.5 text-[11px] font-medium transition-colors",
            more || (!MOBILE.some((h) => isActive(h)) && pathname !== "/dashboard") ? "text-mint" : "text-mist hover:text-white",
          )}
        >
          <Icon d="M5 12h.01 M12 12h.01 M19 12h.01" size={22} className="[stroke-width:3.5]" />
          More
        </button>
      </nav>

      <AnimatePresence>
        {more && (
          <>
            <motion.button
              aria-label="Close menu"
              onClick={() => setMore(false)}
              className="fixed inset-0 z-30 bg-midnight/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              id="more-sheet"
              role="dialog"
              aria-label="More"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-[35] rounded-t-[28px] bg-white px-5 pb-28 pt-3 lg:hidden"
            >
              <span aria-hidden="true" className="mx-auto mb-4 block h-1.5 w-10 rounded-full bg-slate-200" />
              <ul className="grid grid-cols-2 gap-2.5">
                {NAV.filter((n) => !MOBILE.includes(n.href)).map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className={clsx(
                        "flex min-h-14 items-center gap-3 rounded-2xl px-4 font-semibold transition-colors",
                        isActive(n.href) ? "bg-midnight text-white" : "bg-cloud text-ink hover:bg-mint-soft",
                      )}
                    >
                      <Icon d={n.icon} />
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <button onClick={logout} disabled={leaving} className="flex min-h-14 w-full items-center gap-3 rounded-2xl bg-cloud px-4 font-semibold text-ink transition-colors hover:bg-danger-tint hover:text-danger-ink">
                    <Icon d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9" />
                    Log out
                  </button>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
