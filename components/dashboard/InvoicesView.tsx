"use client";

import { useMemo, useState, type FormEvent } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { invoiceStatus, invoiceTotal, useKova, type Invoice, type InvoiceItem } from "@/lib/store";
import { CURRENCIES, convertCents, formatMoney, parseAmount, type Currency } from "@/lib/money";
import { useHydrated } from "@/lib/useHydrated";
import { KovaMark } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/components/auth/AuthShell";
import { Flag } from "@/components/illustrations/Flags";
import { Dialog } from "./Dialog";
import { DashboardSkeleton, PageHeader, Panel, StatusChip } from "./ui";
import { EASE } from "@/components/motion/Reveal";

type Filter = "all" | "due" | "overdue" | "paid";
const FILTERS: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Due", value: "due" },
  { label: "Overdue", value: "overdue" },
  { label: "Paid", value: "paid" },
];

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function dueLabel(inv: Invoice) {
  const st = invoiceStatus(inv);
  if (st === "paid") return `Paid ${fmtDate(inv.paidOn ?? inv.due)}`;
  const days = Math.round((new Date(inv.due).getTime() - Date.now()) / 86_400_000);
  if (st === "overdue") return `${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} overdue`;
  return days <= 0 ? "Due today" : `Due in ${days} day${days === 1 ? "" : "s"}`;
}

export function InvoicesView({ name, email }: { name: string; email: string }) {
  const ready = useHydrated();
  const { invoices, markInvoicePaid } = useKova();
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const rows = useMemo(() => invoices.filter((i) => filter === "all" || invoiceStatus(i) === filter), [invoices, filter]);

  if (!ready) return <DashboardSkeleton />;

  const outstanding = invoices.filter((i) => invoiceStatus(i) !== "paid").reduce((s, i) => s + convertCents(i.amount, i.currency, "USD"), 0);
  const overdue = invoices.filter((i) => invoiceStatus(i) === "overdue").length;
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
  const paidMonth = invoices
    .filter((i) => i.status === "paid" && new Date(i.paidOn ?? i.due).getTime() >= monthStart)
    .reduce((s, i) => s + convertCents(i.amount, i.currency, "USD"), 0);
  const open = invoices.find((i) => i.id === openId) ?? null;

  return (
    <div>
      <PageHeader title="Invoices" intro="Bill clients in their own currency and see who has paid.">
        <Button arrow size="md" onClick={() => setCreating(true)} className="!py-1">
          New invoice
        </Button>
      </PageHeader>

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Waiting to be paid", value: formatMoney(outstanding, "USD"), tone: "text-ink" },
          { label: "Overdue", value: `${overdue} invoice${overdue === 1 ? "" : "s"}`, tone: overdue ? "text-danger-ink" : "text-ink" },
          { label: "Paid this month", value: formatMoney(paidMonth, "USD"), tone: "text-mint-deep" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
            className="rounded-3xl border border-slate-200 bg-white p-5"
          >
            <span className="text-[13px] text-ink-mute">{s.label}</span>
            <b className={`tabular mt-1 block font-display text-2xl ${s.tone}`}>{s.value}</b>
          </motion.div>
        ))}
      </div>

      <Panel>
        <div role="tablist" aria-label="Filter invoices" className="no-scrollbar -mx-1 mb-4 flex gap-1.5 overflow-x-auto px-1">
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
        {rows.length === 0 ? (
          <p className="py-10 text-center text-ink-mute">No invoices here.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-slate-100">
            {rows.map((inv) => {
              const st = invoiceStatus(inv);
              return (
                <li key={inv.id}>
                  <button
                    onClick={() => setOpenId(inv.id)}
                    className="flex w-full items-center gap-4 rounded-2xl px-2 py-3.5 text-left transition-colors hover:bg-cloud"
                  >
                    <Flag currency={inv.currency} size={32} />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <b className="truncate text-[15px]">{inv.client}</b>
                      <span className="text-[13px] text-ink-mute">
                        {inv.number} · {dueLabel(inv)}
                      </span>
                    </span>
                    <span className="flex flex-col items-end gap-1">
                      <b className="tabular text-[15px]">{formatMoney(inv.amount, inv.currency)}</b>
                      <StatusChip status={st} label={st === "due" ? "Due" : undefined} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>

      <Dialog open={!!open} onClose={() => setOpenId(null)} title={open ? `Invoice ${open.number}` : "Invoice"} size="lg">
        {open && <InvoicePreview inv={open} name={name} email={email} onPaid={() => markInvoicePaid(open.id)} />}
      </Dialog>

      <Dialog open={creating} onClose={() => setCreating(false)} title="New invoice" size="lg">
        <NewInvoiceForm
          onDone={(id) => {
            setCreating(false);
            setOpenId(id);
          }}
        />
      </Dialog>
    </div>
  );
}

function InvoicePreview({ inv, name, email, onPaid }: { inv: Invoice; name: string; email: string; onPaid: () => void }) {
  const [copied, setCopied] = useState(false);
  const st = invoiceStatus(inv);
  const link = `https://kova.app/pay/${inv.number.toLowerCase()}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <article className="relative overflow-hidden rounded-3xl border border-slate-200 bg-cloud p-5 sm:p-7">
        {st === "paid" && (
          <span className="absolute right-6 top-16 rotate-[-14deg] rounded-lg border-[3px] border-mint-deep px-3 py-1 font-display text-2xl font-bold text-mint-deep sm:right-8 sm:top-8">
            PAID
          </span>
        )}
        <div className="flex items-center gap-2.5">
          <KovaMark size={30} />
          <span className="flex flex-col">
            <b className="text-[15px]">{name}</b>
            <span className="text-xs text-ink-mute">{email}</span>
          </span>
        </div>
        <div className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <span className="text-xs text-ink-mute">Bill to</span>
            <b className="block">{inv.client}</b>
            <span className="text-ink-soft">{inv.email}</span>
          </div>
          <div>
            <span className="text-xs text-ink-mute">Issued</span>
            <b className="block">{fmtDate(inv.issued)}</b>
          </div>
          <div>
            <span className="text-xs text-ink-mute">Due</span>
            <b className="block">{fmtDate(inv.due)}</b>
          </div>
        </div>
        <table className="mt-6 w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-ink-mute">
              <th className="pb-2 font-medium">Item</th>
              <th className="pb-2 text-right font-medium">Qty</th>
              <th className="hidden pb-2 text-right font-medium sm:table-cell">Price</th>
              <th className="pb-2 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody>
            {inv.items.map((it, i) => (
              <tr key={i} className="border-t border-slate-200">
                <td className="py-3 pr-2">{it.description}</td>
                <td className="tabular py-3 text-right">{it.qty}</td>
                <td className="tabular hidden py-3 text-right sm:table-cell">{formatMoney(it.unit, inv.currency)}</td>
                <td className="tabular py-3 text-right font-semibold">{formatMoney(Math.round(it.qty * it.unit), inv.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-2 flex items-center justify-between border-t-2 border-midnight pt-4">
          <b>Total</b>
          <b className="tabular font-display text-2xl">{formatMoney(inv.amount, inv.currency)}</b>
        </div>
      </article>

      {st === "paid" ? (
        <p className="rounded-2xl bg-mint-tint px-4 py-3 text-sm font-medium text-mint-deep">
          Paid on {fmtDate(inv.paidOn ?? inv.due)}. The money is in your {inv.currency} wallet.
        </p>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={onPaid} arrow className="flex-1">
            Simulate client payment
          </Button>
          <Button variant="outline" onClick={copyLink}>
            {copied ? "Link copied" : "Copy payment link"}
          </Button>
        </div>
      )}
      <p className="text-xs text-ink-mute">In the demo, “Simulate client payment” plays the client’s part and adds the money to your wallet.</p>
    </div>
  );
}

type Draft = { description: string; qty: string; price: string };
const emptyLine = (): Draft => ({ description: "", qty: "1", price: "" });

function NewInvoiceForm({ onDone }: { onDone: (id: string) => void }) {
  const createInvoice = useKova((s) => s.createInvoice);
  const [client, setClient] = useState("");
  const [email, setEmail] = useState("");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [due, setDue] = useState(14);
  const [lines, setLines] = useState<Draft[]>([emptyLine()]);
  const [error, setError] = useState("");

  const items: (InvoiceItem | null)[] = lines.map((l) => {
    const unit = parseAmount(l.price);
    const qty = Number(l.qty);
    return l.description.trim() && unit && qty > 0 && Number.isFinite(qty) ? { description: l.description.trim(), qty, unit } : null;
  });
  const valid = items.filter((i): i is InvoiceItem => !!i);
  const total = invoiceTotal(valid);

  function update(i: number, patch: Partial<Draft>) {
    setLines((ls) => ls.map((l, k) => (k === i ? { ...l, ...patch } : l)));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (client.trim().length < 2) return setError("Add who the invoice is for.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Add a valid email for the client.");
    if (!valid.length || items.some((x, i) => !x && (lines[i].description || lines[i].price))) return setError("Each line needs a description, a quantity and a price.");
    const inv = createInvoice({ client: client.trim(), email: email.trim(), currency, items: valid, dueInDays: due });
    onDone(inv.id);
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Client name
          <input value={client} onChange={(e) => setClient(e.target.value)} placeholder="Northwind Studio" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Client email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="accounts@client.com" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Currency
          <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className={inputClass}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} · {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Payment due
          <select value={due} onChange={(e) => setDue(Number(e.target.value))} className={inputClass}>
            {[7, 14, 30].map((d) => (
              <option key={d} value={d}>
                In {d} days
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2 text-sm font-semibold">What you’re billing for</legend>
        {lines.map((l, i) => (
          <div key={i} className="grid grid-cols-[1fr_64px_110px_auto] items-center gap-2">
            <input aria-label={`Line ${i + 1} description`} value={l.description} onChange={(e) => update(i, { description: e.target.value })} placeholder="Description" className={`${inputClass} !h-12`} />
            <input aria-label={`Line ${i + 1} quantity`} inputMode="numeric" value={l.qty} onChange={(e) => update(i, { qty: e.target.value })} className={`${inputClass} !h-12 !px-3 text-center`} />
            <input aria-label={`Line ${i + 1} price`} inputMode="decimal" value={l.price} onChange={(e) => update(i, { price: e.target.value })} placeholder="Price" className={`${inputClass} tabular !h-12 !px-3`} />
            <button
              type="button"
              onClick={() => setLines((ls) => (ls.length > 1 ? ls.filter((_, k) => k !== i) : ls))}
              disabled={lines.length === 1}
              aria-label={`Remove line ${i + 1}`}
              className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-ink-mute transition-colors hover:bg-danger-tint hover:text-danger-ink disabled:opacity-30"
            >
              ×
            </button>
          </div>
        ))}
        <button type="button" onClick={() => setLines((ls) => [...ls, emptyLine()])} className="self-start rounded-full px-1 py-2 text-sm font-semibold text-electric-deep transition-colors hover:text-ink">
          + Add a line
        </button>
      </fieldset>

      <div className="flex items-center justify-between rounded-2xl bg-cloud px-5 py-4">
        <span className="text-ink-soft">Total</span>
        <b className="tabular font-display text-2xl">{formatMoney(total, currency)}</b>
      </div>
      <p role="alert" aria-live="polite" className="text-sm font-medium text-danger-ink empty:hidden">
        {error}
      </p>
      <Button type="submit" arrow>
        Create invoice
      </Button>
    </form>
  );
}
