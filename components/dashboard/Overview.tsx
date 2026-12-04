"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { invoiceStatus, monthlyFlow, totalInUSD, useKova } from "@/lib/store";
import { CURRENCIES, USD_RATES, convertCents, formatMoney, type Currency } from "@/lib/money";
import { useHydrated } from "@/lib/useHydrated";
import { DETAILS, PLURAL } from "@/lib/wallet-details";
import { Flag } from "@/components/illustrations/Flags";
import { MoneyChart } from "./MoneyChart";
import { Dialog } from "./Dialog";
import { DashboardSkeleton, Panel, StatusChip, TxTable } from "./ui";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export function Overview({ name }: { name: string }) {
  const ready = useHydrated();
  const params = useSearchParams();
  const { balances, transactions, invoices } = useKova();
  const [welcome, setWelcome] = useState(params.get("welcome") === "1");
  const [receive, setReceive] = useState(false);
  const [receiveCur, setReceiveCur] = useState<Currency>("USD");
  const [copied, setCopied] = useState("");

  const total = totalInUSD(balances);
  const flow = useMemo(() => monthlyFlow(transactions), [transactions]);
  const weekIn = transactions
    .filter((t) => t.kind === "in" && Date.now() - new Date(t.date).getTime() < 7 * 86_400_000)
    .reduce((s, t) => s + convertCents(t.amount, t.currency, "USD"), 0);

  if (!ready) return <DashboardSkeleton />;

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
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[26px] font-bold tracking-tight sm:text-[30px]">
            {greeting()}, {name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-[15px] text-ink-soft">Here is where your money stands today.</p>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-ink-soft">
          {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
        </span>
      </div>

      <AnimatePresence>
        {welcome && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 rounded-3xl bg-mint-tint px-5 py-4 text-mint-deep">
              <p className="text-[15px]">
                <b>Your account is ready.</b> We’ve added sample balances so you can try sending and converting straight away.
              </p>
              <button onClick={() => setWelcome(false)} className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-midnight hover:text-white">
                Got it
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-5 xl:grid-cols-3">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0B0F1F_0%,#1B2F73_60%,#477BFF_100%)] p-6 text-white sm:p-7 xl:col-span-2"
        >
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full border-[28px] border-white/5" />
          <span className="text-sm text-[#C7D2FE]">Total balance · shown in USD</span>
          <p className="tabular mt-2 font-display text-[40px] font-bold tracking-tight sm:text-[48px]">{formatMoney(total, "USD")}</p>
          <span className="mt-2 inline-block rounded-full bg-mint/20 px-3 py-1.5 text-[13px] font-semibold text-mint">
            {weekIn > 0 ? `+ ${formatMoney(weekIn, "USD")} received this week` : "No payments in this week yet"}
          </span>
          <div className="mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
            <Link href="/dashboard/send" className="inline-flex min-h-12 items-center justify-center rounded-full bg-mint px-4 sm:px-6 font-semibold text-midnight transition-colors duration-500 hover:bg-white">
              Send
            </Link>
            <button onClick={() => setReceive(true)} className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-4 sm:px-6 font-semibold text-midnight transition-colors duration-500 hover:bg-mint">
              Receive
            </button>
            <Link href="/dashboard/convert" className="inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-white/50 px-4 sm:px-6 font-semibold text-white transition-colors duration-500 hover:bg-white hover:text-midnight">
              Convert
            </Link>
          </div>
        </motion.section>

        <Panel title="Today’s rates" action={<span className="text-xs text-ink-mute">Sample rates</span>}>
          <ul className="flex flex-col gap-3.5">
            {(["GBP", "EUR", "CAD"] as Currency[]).map((c) => (
              <li key={c} className="flex items-center justify-between text-[15px]">
                <span className="flex items-center gap-2.5 text-ink-soft">
                  <Flag currency="USD" size={20} />
                  USD → {c}
                  <Flag currency={c} size={20} />
                </span>
                <b className="tabular">{USD_RATES[c].toFixed(2)}</b>
              </li>
            ))}
            <li className="flex items-center justify-between text-[15px]">
              <span className="flex items-center gap-2.5 text-ink-soft">
                <Flag currency="GBP" size={20} />
                GBP → EUR
                <Flag currency="EUR" size={20} />
              </span>
              <b className="tabular">{(USD_RATES.EUR / USD_RATES.GBP).toFixed(2)}</b>
            </li>
          </ul>
        </Panel>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {CURRENCIES.map((c, i) => (
          <motion.div
            key={c.code}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 * i }}
            className="flex flex-col gap-1.5 rounded-3xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <span className="flex items-center gap-2 text-[13px] font-semibold text-ink-soft">
              <Flag currency={c.code} size={22} />
              {c.code}
            </span>
            <b className="tabular text-lg sm:text-[22px]">{formatMoney(balances[c.code], c.code)}</b>
            <span className="text-[13px] text-ink-mute">{c.name}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <Panel title="Money in vs out" className="xl:col-span-2">
          <MoneyChart data={flow} />
        </Panel>
        <Panel
          title="Invoices"
          action={
            <Link href="/dashboard/invoices" className="text-sm font-semibold text-electric-deep transition-colors hover:text-ink">
              See all
            </Link>
          }
        >
          <ul className="flex flex-col gap-4">
            {invoices.slice(0, 4).map((inv) => (
              <li key={inv.id} className="flex items-center justify-between gap-3">
                <span className="flex flex-col">
                  <b className="text-[15px]">{inv.client}</b>
                  <span className="tabular text-[13px] text-ink-mute">
                    {inv.number} · {formatMoney(inv.amount, inv.currency)}
                  </span>
                </span>
                <StatusChip status={invoiceStatus(inv)} label={invoiceStatus(inv) === "due" ? "Due soon" : undefined} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel
        title="Recent transactions"
        action={
          <Link href="/dashboard/transactions" className="text-sm font-semibold text-electric-deep transition-colors hover:text-ink">
            See all
          </Link>
        }
      >
        <TxTable rows={transactions.slice(0, 5)} />
      </Panel>

      <Dialog open={receive} onClose={() => setReceive(false)} title="Receive money">
        <div className="mb-4 flex flex-wrap gap-2">
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              onClick={() => setReceiveCur(c.code)}
              aria-pressed={receiveCur === c.code}
              className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-semibold transition-colors ${
                receiveCur === c.code ? "border-midnight bg-midnight text-white" : "border-slate-200 hover:border-midnight hover:text-ink"
              }`}
            >
              <Flag currency={c.code} size={18} />
              {c.code}
            </button>
          ))}
        </div>
        <p className="mb-3 text-sm text-ink-soft">Share these with clients who pay you in {PLURAL[receiveCur]}.</p>
        <ul className="flex flex-col gap-2.5">
          {[{ label: "Account name", value: name }, ...DETAILS[receiveCur]].map((d) => (
            <li key={d.label} className="flex items-center justify-between gap-3 rounded-2xl bg-cloud px-4 py-3">
              <span className="flex flex-col">
                <span className="text-xs text-ink-mute">{d.label}</span>
                <b className="tabular">{d.value}</b>
              </span>
              <button onClick={() => copy(d.value)} className="rounded-full bg-electric-ice px-3 py-1.5 text-[13px] font-semibold text-electric-deep transition-colors hover:bg-electric-deep hover:text-white">
                {copied === d.value ? "Copied" : "Copy"}
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink-mute">Demo details for the Kova concept. They are not a real bank account.</p>
      </Dialog>
    </div>
  );
}
