"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CONVERT_FEE, convertCents, type Currency } from "./money";

export type TxKind = "in" | "out" | "convert" | "card";
export type Transaction = {
  id: string;
  title: string;
  detail: string;
  kind: TxKind;
  currency: Currency;
  amount: number; // cents, signed (+ in, − out)
  date: string; // ISO
  status: "completed" | "pending";
  cardId?: string;
};
export type InvoiceItem = { description: string; qty: number; unit: number };
export type Invoice = {
  id: string;
  number: string;
  client: string;
  email: string;
  currency: Currency;
  items: InvoiceItem[];
  amount: number;
  status: "paid" | "due" | "overdue";
  issued: string;
  due: string;
  paidOn?: string;
};
export type CardColor = "mint" | "midnight" | "blue";
export type Card = {
  id: string;
  label: string;
  last4: string;
  expiry: string;
  color: CardColor;
  currency: Currency;
  limit: number; // monthly, cents
  spent: number; // this month, cents
  frozen: boolean;
};
export type Recipient = { id: string; name: string; country: string; currency: Currency; account: string };

type NewInvoice = { client: string; email: string; currency: Currency; items: InvoiceItem[]; dueInDays: number };
type NewCard = { label: string; currency: Currency; limit: number; color: CardColor };

type State = {
  balances: Record<Currency, number>;
  transactions: Transaction[];
  invoices: Invoice[];
  recipients: Recipient[];
  cards: Card[];
  send: (input: { recipientId: string; currency: Currency; amount: number; note: string }) => Transaction | string;
  convert: (input: { from: Currency; to: Currency; amount: number }) => Transaction | string;
  createInvoice: (input: NewInvoice) => Invoice;
  markInvoicePaid: (id: string) => void;
  createCard: (input: NewCard) => Card;
  toggleFreeze: (id: string) => void;
  setCardLimit: (id: string, limit: number) => void;
  reset: () => void;
};

const day = 86_400_000;
const ago = (days: number, hour = 10) => {
  const d = new Date(Date.now() - days * day);
  d.setHours(hour, 14, 0, 0);
  return d.toISOString();
};
const uid = () => Math.random().toString(36).slice(2, 10);
export const invoiceTotal = (items: InvoiceItem[]) => items.reduce((s, i) => s + Math.round(i.qty * i.unit), 0);

function seed() {
  const transactions: Transaction[] = [
    { id: uid(), title: "Northwind Studio", detail: "Invoice INV-2045", kind: "in", currency: "USD", amount: 320000, date: ago(0, 9), status: "completed" },
    { id: uid(), title: "USD to GBP", detail: "Conversion", kind: "convert", currency: "GBP", amount: 78000, date: ago(1), status: "completed" },
    { id: uid(), title: "Liam Carter", detail: "Payout", kind: "out", currency: "GBP", amount: -45000, date: ago(2, 15), status: "pending" },
    { id: uid(), title: "Pixelcloud", detail: "Card · Design tools", kind: "card", currency: "USD", amount: -4500, date: ago(3, 11), status: "completed", cardId: "c1" },
    { id: uid(), title: "Bluebird Media", detail: "Payment received", kind: "in", currency: "GBP", amount: 115000, date: ago(6, 13), status: "completed" },
    { id: uid(), title: "Skyline Air", detail: "Card · Travel", kind: "card", currency: "EUR", amount: -21800, date: ago(7, 7), status: "completed", cardId: "c2" },
    { id: uid(), title: "Harbour & Co", detail: "Payment received", kind: "in", currency: "EUR", amount: 86000, date: ago(9, 16), status: "completed" },
    { id: uid(), title: "Sofia Marin", detail: "Payout", kind: "out", currency: "EUR", amount: -32000, date: ago(12, 10), status: "completed" },
    { id: uid(), title: "Cloudhost", detail: "Card · Hosting", kind: "card", currency: "USD", amount: -2900, date: ago(14, 8), status: "completed", cardId: "c1" },
    { id: uid(), title: "Maple Print Co", detail: "Payment received", kind: "in", currency: "CAD", amount: 64000, date: ago(18, 12), status: "completed" },
  ];
  const invoices: Invoice[] = [
    {
      id: uid(), number: "INV-2045", client: "Northwind Studio", email: "accounts@northwind.example", currency: "USD",
      items: [{ description: "Brand identity design", qty: 1, unit: 280000 }, { description: "Social media templates", qty: 4, unit: 10000 }],
      amount: 320000, status: "paid", issued: ago(14), due: ago(0), paidOn: ago(0, 9),
    },
    {
      id: uid(), number: "INV-2046", client: "Bluebird Media", email: "finance@bluebird.example", currency: "GBP",
      items: [{ description: "Podcast cover artwork", qty: 1, unit: 65000 }, { description: "Episode thumbnails", qty: 10, unit: 5000 }],
      amount: 115000, status: "due", issued: ago(10), due: ago(-4),
    },
    {
      id: uid(), number: "INV-2041", client: "Harbour & Co", email: "hello@harbour.example", currency: "EUR",
      items: [{ description: "Website landing page design", qty: 1, unit: 86000 }],
      amount: 86000, status: "overdue", issued: ago(35), due: ago(5),
    },
  ];
  const cards: Card[] = [
    { id: "c1", label: "Software & tools", last4: "4417", expiry: "08/29", color: "mint", currency: "USD", limit: 50000, spent: 7400, frozen: false },
    { id: "c2", label: "Travel", last4: "2290", expiry: "03/28", color: "midnight", currency: "EUR", limit: 150000, spent: 21800, frozen: false },
    { id: "c3", label: "Old subscriptions", last4: "7731", expiry: "11/27", color: "blue", currency: "GBP", limit: 20000, spent: 0, frozen: true },
  ];
  const recipients: Recipient[] = [
    { id: "r1", name: "Liam Carter", country: "United Kingdom", currency: "GBP", account: "•••• 4471" },
    { id: "r2", name: "Sofia Marin", country: "Spain", currency: "EUR", account: "•••• 9032" },
    { id: "r3", name: "Daniel Okafor", country: "Canada", currency: "CAD", account: "•••• 2218" },
    { id: "r4", name: "Ava Thompson", country: "United States", currency: "USD", account: "•••• 6604" },
  ];
  return {
    balances: { USD: 1294010, GBP: 621055, EUR: 298000, CAD: 142075 } as Record<Currency, number>,
    transactions,
    invoices,
    recipients,
    cards,
  };
}

export const useKova = create<State>()(
  persist(
    (set, get) => ({
      ...seed(),
      send: ({ recipientId, currency, amount, note }) => {
        const r = get().recipients.find((x) => x.id === recipientId);
        if (!r) return "Choose who you are sending to.";
        if (amount > get().balances[currency]) return "That is more than you have in this wallet.";
        const tx: Transaction = {
          id: uid(),
          title: r.name,
          detail: note ? `Payout · ${note}` : "Payout",
          kind: "out",
          currency,
          amount: -amount,
          date: new Date().toISOString(),
          status: "pending",
        };
        set((s) => ({
          balances: { ...s.balances, [currency]: s.balances[currency] - amount },
          transactions: [tx, ...s.transactions],
        }));
        return tx;
      },
      convert: ({ from, to, amount }) => {
        if (from === to) return "Pick two different currencies.";
        if (amount > get().balances[from]) return "That is more than you have in this wallet.";
        const fee = Math.round(amount * CONVERT_FEE);
        const received = convertCents(amount - fee, from, to);
        const tx: Transaction = {
          id: uid(),
          title: `${from} to ${to}`,
          detail: "Conversion",
          kind: "convert",
          currency: to,
          amount: received,
          date: new Date().toISOString(),
          status: "completed",
        };
        set((s) => ({
          balances: { ...s.balances, [from]: s.balances[from] - amount, [to]: s.balances[to] + received },
          transactions: [tx, ...s.transactions],
        }));
        return tx;
      },
      createInvoice: ({ client, email, currency, items, dueInDays }) => {
        const highest = Math.max(2040, ...get().invoices.map((i) => parseInt(i.number.replace(/\D/g, ""), 10) || 0));
        const now = new Date();
        const invoice: Invoice = {
          id: uid(),
          number: `INV-${highest + 1}`,
          client,
          email,
          currency,
          items,
          amount: invoiceTotal(items),
          status: "due",
          issued: now.toISOString(),
          due: new Date(now.getTime() + dueInDays * day).toISOString(),
        };
        set((s) => ({ invoices: [invoice, ...s.invoices] }));
        return invoice;
      },
      markInvoicePaid: (id) => {
        const inv = get().invoices.find((i) => i.id === id);
        if (!inv || inv.status === "paid") return;
        const now = new Date().toISOString();
        const tx: Transaction = {
          id: uid(),
          title: inv.client,
          detail: `Invoice ${inv.number}`,
          kind: "in",
          currency: inv.currency,
          amount: inv.amount,
          date: now,
          status: "completed",
        };
        set((s) => ({
          invoices: s.invoices.map((i) => (i.id === id ? { ...i, status: "paid", paidOn: now } : i)),
          balances: { ...s.balances, [inv.currency]: s.balances[inv.currency] + inv.amount },
          transactions: [tx, ...s.transactions],
        }));
      },
      createCard: ({ label, currency, limit, color }) => {
        const exp = new Date();
        const card: Card = {
          id: uid(),
          label,
          last4: String(1000 + Math.floor(Math.random() * 9000)),
          expiry: `${String(exp.getMonth() + 1).padStart(2, "0")}/${String((exp.getFullYear() + 3) % 100).padStart(2, "0")}`,
          color,
          currency,
          limit,
          spent: 0,
          frozen: false,
        };
        set((s) => ({ cards: [...s.cards, card] }));
        return card;
      },
      toggleFreeze: (id) => set((s) => ({ cards: s.cards.map((c) => (c.id === id ? { ...c, frozen: !c.frozen } : c)) })),
      setCardLimit: (id, limit) => set((s) => ({ cards: s.cards.map((c) => (c.id === id ? { ...c, limit } : c)) })),
      reset: () => set(seed()),
    }),
    {
      name: "kova-demo",
      version: 2,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        balances: s.balances,
        transactions: s.transactions,
        invoices: s.invoices,
        recipients: s.recipients,
        cards: s.cards,
      }),
      // Update 1 saved invoices without line items and had no cards: start those fresh, keep balances and activity.
      migrate: (persisted, version) => {
        const fresh = seed();
        const old = (persisted ?? {}) as Partial<ReturnType<typeof seed>>;
        if (version < 2) return { ...fresh, balances: old.balances ?? fresh.balances, transactions: old.transactions ?? fresh.transactions };
        return old;
      },
    },
  ),
);

/** Invoices past their due date count as overdue even if nobody updated them. */
export function invoiceStatus(inv: Invoice): Invoice["status"] {
  if (inv.status === "paid") return "paid";
  return new Date(inv.due).getTime() < Date.now() ? "overdue" : "due";
}

/** Total of every wallet, shown in US dollars. */
export function totalInUSD(balances: Record<Currency, number>) {
  return (Object.keys(balances) as Currency[]).reduce((sum, c) => sum + convertCents(balances[c], c, "USD"), 0);
}

/** Money in vs out for the last six months, in USD. Earlier months are fixed sample history. */
export function monthlyFlow(transactions: Transaction[]) {
  const history = [
    { inn: 980000, out: 610000 },
    { inn: 1240000, out: 790000 },
    { inn: 1060000, out: 880000 },
    { inn: 1510000, out: 700000 },
    { inn: 1320000, out: 960000 },
  ];
  const now = new Date();
  const thisMonth = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear() && t.kind !== "convert";
  });
  const current = {
    inn: thisMonth.filter((t) => t.amount > 0).reduce((s, t) => s + convertCents(t.amount, t.currency, "USD"), 0),
    out: -thisMonth.filter((t) => t.amount < 0).reduce((s, t) => s + convertCents(t.amount, t.currency, "USD"), 0),
  };
  const all = [...history, current];
  return all.map((m, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (all.length - 1 - i), 1);
    return { label: d.toLocaleString("en-US", { month: "short" }), ...m };
  });
}
