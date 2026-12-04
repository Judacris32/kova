"use client";

import clsx from "clsx";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { Transaction } from "@/lib/store";
import { formatMoney } from "@/lib/money";
import { EASE } from "@/components/motion/Reveal";

export function Panel({ className, children, title, action }: { className?: string; children: ReactNode; title?: string; action?: ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={clsx("rounded-3xl border border-slate-200 bg-white p-5 sm:p-6", className)}
    >
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-display text-[17px] font-bold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </motion.section>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[26px] font-bold tracking-tight sm:text-[30px]">{title}</h1>
        {intro && <p className="mt-1 text-[15px] text-ink-soft">{intro}</p>}
      </div>
      {children}
    </div>
  );
}

const chip = {
  completed: "bg-mint-tint text-mint-deep",
  paid: "bg-mint-tint text-mint-deep",
  pending: "bg-warn-tint text-warn-ink",
  due: "bg-warn-tint text-warn-ink",
  overdue: "bg-danger-tint text-danger-ink",
} as const;

export function StatusChip({ status, label }: { status: keyof typeof chip; label?: string }) {
  return <span className={clsx("inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold", !label && "capitalize", chip[status])}>{label ?? status}</span>;
}

export function TxIcon({ kind }: { kind: Transaction["kind"] }) {
  const map = {
    in: { cls: "bg-mint-tint text-mint-deep", d: "M17 7 7 17M16 17H7V8" },
    out: { cls: "bg-[#FFEDE5] text-[#B4441C]", d: "M7 17 17 7M8 7h9v9" },
    convert: { cls: "bg-electric-ice text-electric-deep", d: "M7 7h11l-3-3M17 17H6l3 3" },
    card: { cls: "bg-slate-100 text-ink-soft", d: "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z M2 10h20" },
  }[kind];
  return (
    <span className={clsx("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", map.cls)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={map.d} />
      </svg>
    </span>
  );
}

export function formatWhen(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const days = Math.floor((new Date(now.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86_400_000);
  const time = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  if (days === 0) return `Today, ${time}`;
  if (days === 1) return "Yesterday";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function TxRow({ tx, compact }: { tx: Transaction; compact?: boolean }) {
  const wide = compact ? "hidden" : "hidden sm:table-cell";
  return (
    <tr className="border-t border-slate-100">
      <td className="py-3.5 pr-3">
        <span className="flex items-center gap-3">
          <TxIcon kind={tx.kind} />
          <span className="flex flex-col">
            <b className="text-[15px]">{tx.title}</b>
            <span className="text-[13px] text-ink-mute">{tx.detail}</span>
            <span className={clsx("text-[13px] text-ink-mute", !compact && "sm:hidden")}>
              {formatWhen(tx.date)}
              {tx.status === "pending" ? " · Pending" : ""}
            </span>
          </span>
        </span>
      </td>
      <td className={clsx(wide, "whitespace-nowrap py-3.5 pr-3 text-sm text-ink-soft")}>{formatWhen(tx.date)}</td>
      <td className={clsx(wide, "py-3.5 pr-3")}>
        <StatusChip status={tx.status} />
      </td>
      <td className={clsx("tabular whitespace-nowrap py-3.5 text-right text-[15px] font-semibold", tx.amount > 0 && tx.kind !== "convert" ? "text-mint-deep" : "text-ink")}>
        {formatMoney(tx.amount, tx.currency, { sign: tx.kind === "in" })}
      </td>
    </tr>
  );
}

export function TxTable({ rows, compact }: { rows: Transaction[]; compact?: boolean }) {
  const wide = compact ? "hidden" : "hidden sm:table-cell";
  if (!rows.length) return <p className="py-10 text-center text-ink-mute">Nothing here yet.</p>;
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <table className={clsx("w-full border-collapse text-left", !compact && "sm:min-w-[560px]")}>
        <thead>
          <tr className="text-[13px] text-ink-mute">
            <th className="pb-2 font-medium">Name</th>
            <th className={clsx(wide, "pb-2 font-medium")}>Date</th>
            <th className={clsx(wide, "pb-2 font-medium")}>Status</th>
            <th className="pb-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <TxRow key={t.id} tx={t} compact={compact} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading your dashboard" className="grid gap-5">
      <div className="h-10 w-64 animate-pulse rounded-xl bg-slate-200" />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="h-56 animate-pulse rounded-3xl bg-slate-200 lg:col-span-2" />
        <div className="h-56 animate-pulse rounded-3xl bg-slate-200" />
      </div>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-3xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}
