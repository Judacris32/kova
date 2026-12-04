"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { useKova, type TxKind } from "@/lib/store";
import { useHydrated } from "@/lib/useHydrated";
import { DashboardSkeleton, PageHeader, Panel, TxTable } from "./ui";

const FILTERS: { label: string; value: "all" | TxKind }[] = [
  { label: "All", value: "all" },
  { label: "Money in", value: "in" },
  { label: "Payouts", value: "out" },
  { label: "Conversions", value: "convert" },
  { label: "Card", value: "card" },
];

export function TransactionsView() {
  const ready = useHydrated();
  const { transactions } = useKova();
  const [filter, setFilter] = useState<"all" | TxKind>("all");
  const [q, setQ] = useState("");

  const rows = useMemo(
    () =>
      transactions.filter(
        (t) => (filter === "all" || t.kind === filter) && `${t.title} ${t.detail}`.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [transactions, filter, q],
  );

  if (!ready) return <DashboardSkeleton />;

  function exportCsv() {
    const lines = [["Date", "Name", "Detail", "Status", "Currency", "Amount"].join(",")];
    rows.forEach((t) =>
      lines.push([new Date(t.date).toISOString().slice(0, 10), t.title, t.detail, t.status, t.currency, (t.amount / 100).toFixed(2)].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")),
    );
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "kova-transactions.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div>
      <PageHeader title="Transactions" intro="Every payment in and out of your wallets.">
        <button onClick={exportCsv} className="min-h-11 rounded-full border-[1.5px] border-midnight px-5 text-[15px] font-semibold transition-colors duration-500 hover:bg-midnight hover:text-white">
          Export CSV
        </button>
      </PageHeader>
      <Panel>
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div role="tablist" aria-label="Filter transactions" className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={clsx(
                  "min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors duration-300",
                  filter === f.value ? "bg-midnight text-white" : "bg-cloud text-ink-soft hover:bg-mint-soft hover:text-ink",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <label className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-3.5 text-ink-mute md:w-64">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name" aria-label="Search transactions" className="w-full bg-transparent text-[15px] text-ink outline-none" />
          </label>
        </div>
        <TxTable rows={rows} />
      </Panel>
    </div>
  );
}
