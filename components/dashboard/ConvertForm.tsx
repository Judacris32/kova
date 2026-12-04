"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useKova, type Transaction } from "@/lib/store";
import { CONVERT_FEE, CURRENCIES, convertCents, formatMoney, parseAmount, rate, type Currency } from "@/lib/money";
import { useHydrated } from "@/lib/useHydrated";
import { Flag } from "@/components/illustrations/Flags";
import { Button } from "@/components/ui/Button";
import { DashboardSkeleton, PageHeader, Panel } from "./ui";
import { EASE } from "@/components/motion/Reveal";

function CurrencySelect({ value, onChange, label }: { value: Currency; onChange: (c: Currency) => void; label: string }) {
  return (
    <label className="relative flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-2 pr-3 font-semibold">
      <Flag currency={value} size={26} />
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as Currency)} className="cursor-pointer appearance-none bg-transparent pr-4 outline-none">
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code}
          </option>
        ))}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute right-3 text-xs">▾</span>
    </label>
  );
}

export function ConvertForm() {
  const ready = useHydrated();
  const { balances, convert } = useKova();
  const [from, setFrom] = useState<Currency>("USD");
  const [to, setTo] = useState<Currency>("GBP");
  const [amountText, setAmountText] = useState("1,000");
  const [error, setError] = useState("");
  const [done, setDone] = useState<Transaction | null>(null);

  if (!ready) return <DashboardSkeleton />;

  const amount = parseAmount(amountText);
  const fee = amount ? Math.round(amount * CONVERT_FEE) : 0;
  const receive = amount && from !== to ? convertCents(amount - fee, from, to) : 0;

  function swap() {
    setFrom(to);
    setTo(from);
    setError("");
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (from === to) return setError("Pick two different currencies.");
    if (!amount) return setError("Enter an amount, like 250 or 250.50.");
    const res = convert({ from, to, amount });
    if (typeof res === "string") return setError(res);
    setError("");
    setDone(res);
  }

  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="Convert" intro="Move money between your wallets. You see the rate and fee before you confirm." />
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
            <Panel className="flex flex-col gap-5">
              <div className="relative flex flex-col gap-2.5 rounded-[22px] bg-electric-ice p-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-[0_6px_16px_rgba(11,15,31,0.05)]">
                  <label className="flex min-w-0 flex-1 flex-col">
                    <span className="text-xs text-ink-soft">You convert</span>
                    <input inputMode="decimal" value={amountText} onChange={(e) => setAmountText(e.target.value)} className="tabular w-full bg-transparent text-2xl font-bold outline-none" aria-label="Amount to convert" />
                  </label>
                  <CurrencySelect value={from} onChange={(c) => setFrom(c)} label="From currency" />
                </div>
                <button
                  type="button"
                  onClick={swap}
                  aria-label="Swap currencies"
                  className="absolute left-1/2 top-1/2 z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-electric-ice bg-midnight text-lg font-bold text-mint transition-transform duration-500 hover:rotate-180"
                >
                  ⇅
                </button>
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-[0_6px_16px_rgba(11,15,31,0.05)]">
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-xs text-ink-soft">You get</span>
                    <b className="tabular truncate text-2xl">{formatMoney(receive, to)}</b>
                  </span>
                  <CurrencySelect value={to} onChange={(c) => setTo(c)} label="To currency" />
                </div>
              </div>

              <dl className="flex flex-col gap-2.5 text-[15px]">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Rate</dt>
                  <dd className="tabular font-semibold">
                    1 {from} = {rate(from, to).toFixed(4)} {to}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Fee ({(CONVERT_FEE * 100).toFixed(1)}%)</dt>
                  <dd className="tabular font-semibold">{formatMoney(fee, from)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Available in {from}</dt>
                  <dd className="tabular font-semibold">{formatMoney(balances[from], from)}</dd>
                </div>
              </dl>

              <p role="alert" aria-live="polite" className="text-sm font-medium text-danger-ink empty:hidden">
                {error}
              </p>
              <Button type="submit" arrow>
                Convert now
              </Button>
              <p className="text-center text-xs text-ink-mute">Demo conversions use fixed sample rates.</p>
            </Panel>
          </motion.form>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }}>
            <Panel className="flex flex-col items-center gap-4 py-10 text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-electric text-3xl font-bold text-midnight">⇄</span>
              <h2 className="font-display text-2xl font-bold">Converted</h2>
              <p className="text-ink-soft">
                {formatMoney(done.amount, done.currency)} is now in your {done.currency} wallet.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <Button variant="outline" onClick={() => setDone(null)}>
                  Convert again
                </Button>
                <Link href="/dashboard" className="inline-flex min-h-14 items-center rounded-full bg-midnight px-6 font-semibold text-white transition-colors duration-500 hover:bg-mint hover:text-midnight">
                  Back to overview
                </Link>
              </div>
            </Panel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
