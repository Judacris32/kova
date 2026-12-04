"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useKova } from "@/lib/store";
import { CURRENCIES, convertCents, formatMoney, type Currency } from "@/lib/money";
import { DETAILS, PLURAL } from "@/lib/wallet-details";
import { useHydrated } from "@/lib/useHydrated";
import { Flag } from "@/components/illustrations/Flags";
import { DashboardSkeleton, PageHeader, Panel, TxTable } from "./ui";
import { EASE } from "@/components/motion/Reveal";

export function WalletsView({ name }: { name: string }) {
  const ready = useHydrated();
  const router = useRouter();
  const params = useSearchParams();
  const { balances, transactions } = useKova();
  const [copied, setCopied] = useState("");
  const fromUrl = params.get("c") as Currency | null;
  const current: Currency = fromUrl && CURRENCIES.some((c) => c.code === fromUrl) ? fromUrl : "USD";

  if (!ready) return <DashboardSkeleton />;

  const info = CURRENCIES.find((c) => c.code === current)!;
  const activity = transactions.filter((t) => t.currency === current);
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
  const thisMonth = activity.filter((t) => new Date(t.date).getTime() >= monthStart && t.kind !== "convert");
  const moneyIn = thisMonth.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const moneyOut = -thisMonth.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("");
    }
  }

  return (
    <div>
      <PageHeader title="Wallets" intro="One wallet per currency, each with its own account details." />

      <div role="tablist" aria-label="Choose a wallet" className="no-scrollbar -mx-1 mb-5 flex gap-3 overflow-x-auto px-1 pb-1">
        {CURRENCIES.map((c) => {
          const active = c.code === current;
          return (
            <button
              key={c.code}
              role="tab"
              aria-selected={active}
              onClick={() => router.replace(`/dashboard/wallets?c=${c.code}`, { scroll: false })}
              className={clsx(
                "flex min-w-[168px] flex-1 flex-col gap-1.5 rounded-3xl border p-4 text-left transition-colors duration-300",
                active ? "border-midnight bg-midnight text-white" : "border-slate-200 bg-white hover:border-midnight",
              )}
            >
              <span className="flex items-center gap-2 text-[13px] font-semibold">
                <Flag currency={c.code} size={22} />
                {c.code}
              </span>
              <b className="tabular text-lg">{formatMoney(balances[c.code], c.code)}</b>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <motion.section
          key={current}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_85%_120%,#0E6B52_0%,#0B0F1F_58%)] p-6 text-white sm:p-7"
        >
          <div aria-hidden="true" className="absolute -right-10 -top-10 opacity-20">
            <Flag currency={current} size={180} />
          </div>
          <span className="relative flex items-center gap-2 text-sm text-mist">
            <Flag currency={current} size={20} />
            {info.name} wallet
          </span>
          <p className="tabular relative mt-3 font-display text-[40px] font-bold tracking-tight sm:text-5xl">{formatMoney(balances[current], current)}</p>
          {current !== "USD" && (
            <p className="tabular relative mt-1 text-sm text-mist">≈ {formatMoney(convertCents(balances[current], current, "USD"), "USD")} at today’s sample rate</p>
          )}
          <div className="relative mt-6 grid grid-cols-2 gap-3 sm:max-w-sm">
            <div className="rounded-2xl bg-white/[0.07] p-3.5">
              <span className="text-xs text-mist">In this month</span>
              <b className="tabular mt-1 block text-mint">{formatMoney(moneyIn, current, { sign: moneyIn > 0 })}</b>
            </div>
            <div className="rounded-2xl bg-white/[0.07] p-3.5">
              <span className="text-xs text-mist">Out this month</span>
              <b className="tabular mt-1 block">{formatMoney(-moneyOut, current)}</b>
            </div>
          </div>
          <div className="relative mt-6 flex flex-wrap gap-2.5">
            <Link href="/dashboard/send" className="inline-flex min-h-12 items-center rounded-full bg-mint px-6 font-semibold text-midnight transition-colors duration-500 hover:bg-white">
              Send {current}
            </Link>
            <Link href="/dashboard/convert" className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-white/50 px-6 font-semibold text-white transition-colors duration-500 hover:bg-white hover:text-midnight">
              Convert
            </Link>
          </div>
        </motion.section>

        <Panel title="Get paid in this wallet">
          <p className="mb-4 text-sm text-ink-soft">Give these to clients who pay you in {PLURAL[current]}.</p>
          <ul className="flex flex-col gap-2.5">
            {[{ label: "Account name", value: name }, ...DETAILS[current]].map((d) => (
              <li key={d.label} className="flex items-center justify-between gap-3 rounded-2xl bg-cloud px-4 py-3">
                <span className="flex min-w-0 flex-col">
                  <span className="text-xs text-ink-mute">{d.label}</span>
                  <b className="tabular truncate">{d.value}</b>
                </span>
                <button
                  onClick={() => copy(d.value)}
                  className="shrink-0 rounded-full bg-electric-ice px-3 py-1.5 text-[13px] font-semibold text-electric-deep transition-colors hover:bg-electric-deep hover:text-white"
                >
                  {copied === d.value ? "Copied" : "Copy"}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-ink-mute">Demo details for the Kova concept. They are not a real bank account.</p>
        </Panel>
      </div>

      <Panel title={`${current} activity`} className="mt-5">
        <TxTable rows={activity} />
      </Panel>
    </div>
  );
}
