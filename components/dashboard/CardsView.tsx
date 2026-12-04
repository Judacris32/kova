"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { useKova, type Card, type CardColor } from "@/lib/store";
import { CURRENCIES, formatMoney, parseAmount, type Currency } from "@/lib/money";
import { useHydrated } from "@/lib/useHydrated";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/components/auth/AuthShell";
import { Dialog } from "./Dialog";
import { DashboardSkeleton, PageHeader, Panel, TxTable } from "./ui";
import { EASE } from "@/components/motion/Reveal";

const SKIN: Record<CardColor, { bg: string; ink: string; sub: string; name: string }> = {
  mint: { bg: "bg-[linear-gradient(135deg,#5BF5C6_0%,#20DFA8_45%,#0FAE80_100%)]", ink: "text-midnight", sub: "text-midnight/70", name: "Mint" },
  midnight: { bg: "bg-[linear-gradient(135deg,#1F2A44_0%,#0B0F1F_70%)]", ink: "text-white", sub: "text-mist", name: "Midnight" },
  blue: { bg: "bg-[linear-gradient(135deg,#8FB0FF_0%,#477BFF_50%,#2C5BD9_100%)]", ink: "text-midnight", sub: "text-midnight/70", name: "Electric" },
};

function Snowflake({ className }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M12 2v20 M3.3 7l17.4 10 M20.7 7 3.3 17 M9 4l3 2 3-2 M9 20l3-2 3 2" />
    </svg>
  );
}

export function PlasticCard({ card, revealed, name }: { card: Card; revealed?: boolean; name: string }) {
  const skin = SKIN[card.color];
  return (
    <div className={clsx("relative aspect-[1.586] w-full overflow-hidden rounded-[22px] p-5 shadow-lift", skin.bg, skin.ink)}>
      <div aria-hidden="true" className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/15" />
      <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-black/10" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <span className="font-display text-xl font-bold italic">Kova</span>
          <span className={clsx("text-xs font-semibold", skin.sub)}>{card.currency} · Virtual</span>
        </div>
        <span className="tabular text-lg font-semibold tracking-[0.14em] sm:text-xl">{revealed ? `4000 0000 0000 ${card.last4}` : `•••• •••• •••• ${card.last4}`}</span>
        <div className="flex items-end justify-between text-xs">
          <span className="flex flex-col">
            <span className={skin.sub}>Card holder</span>
            <b className="text-sm">{name}</b>
          </span>
          <span className="flex flex-col items-end">
            <span className={skin.sub}>Expires</span>
            <b className="tabular text-sm">{card.expiry}</b>
          </span>
        </div>
      </div>
      <AnimatePresence>
        {card.frozen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-[#DCE8FF]/60 backdrop-blur-[3px]"
          >
            <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-electric-deep shadow-lift">
              <Snowflake /> Frozen
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CardsView({ name }: { name: string }) {
  const ready = useHydrated();
  const { cards, transactions, toggleFreeze, setCardLimit } = useKova();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [limitText, setLimitText] = useState("");
  const [limitError, setLimitError] = useState("");
  const [creating, setCreating] = useState(false);

  if (!ready) return <DashboardSkeleton />;

  const card = cards.find((c) => c.id === selectedId) ?? cards[0];
  if (!card) return null;
  const pct = Math.min(100, Math.round((card.spent / Math.max(card.limit, 1)) * 100));
  const cardTx = transactions.filter((t) => t.cardId === card.id);

  function pick(id: string) {
    setSelectedId(id);
    setRevealed(false);
    setEditing(false);
    setLimitError("");
  }

  function saveLimit(e: FormEvent) {
    e.preventDefault();
    const cents = parseAmount(limitText);
    if (!cents) return setLimitError("Enter an amount, like 500.");
    if (cents < card.spent) return setLimitError(`It can’t be lower than what’s already spent (${formatMoney(card.spent, card.currency)}).`);
    setCardLimit(card.id, cents);
    setEditing(false);
    setLimitError("");
  }

  return (
    <div>
      <PageHeader title="Cards" intro="Virtual cards for each project or subscription, each with its own limit.">
        <Button arrow size="md" onClick={() => setCreating(true)} className="!py-1">
          New card
        </Button>
      </PageHeader>

      <div className="no-scrollbar -mx-1 mb-6 flex snap-x gap-4 overflow-x-auto px-1 pb-2">
        {cards.map((c) => (
          <button
            key={c.id}
            onClick={() => pick(c.id)}
            aria-pressed={c.id === card.id}
            aria-label={`${c.label} card ending ${c.last4}`}
            className={clsx(
              "w-[280px] shrink-0 snap-start rounded-[26px] p-1 text-left transition-all duration-500 sm:w-[320px]",
              c.id === card.id ? "ring-[3px] ring-mint-deep ring-offset-2" : "opacity-80 hover:opacity-100",
            )}
          >
            <PlasticCard card={c} name={name} />
            <span className="mt-3 block px-1 text-[15px] font-semibold">{c.label}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Panel title={card.label}>
          <div className="flex flex-col gap-5">
            <div>
              <div className="mb-2 flex items-baseline justify-between text-sm">
                <span className="text-ink-soft">Spent this month</span>
                <span className="tabular">
                  <b>{formatMoney(card.spent, card.currency)}</b> <span className="text-ink-mute">of {formatMoney(card.limit, card.currency)}</span>
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  key={card.id + card.limit}
                  className={clsx("h-full rounded-full", pct > 85 ? "bg-warn" : "bg-mint")}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, ease: EASE }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => toggleFreeze(card.id)}
                className={clsx(
                  "flex min-h-12 items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-500",
                  card.frozen ? "bg-electric text-midnight hover:bg-midnight hover:text-white" : "bg-electric-ice text-electric-deep hover:bg-electric-deep hover:text-white",
                )}
              >
                <Snowflake />
                {card.frozen ? "Unfreeze" : "Freeze"}
              </button>
              <button
                onClick={() => setRevealed((r) => !r)}
                className="flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-midnight font-semibold transition-colors duration-500 hover:bg-midnight hover:text-white"
              >
                {revealed ? "Hide details" : "Show details"}
              </button>
            </div>

            <AnimatePresence initial={false}>
              {revealed && (
                <motion.dl
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="grid grid-cols-3 gap-2.5 overflow-hidden text-sm"
                >
                  {[
                    ["Number", `•••• ${card.last4}`],
                    ["Expires", card.expiry],
                    ["CVC", card.last4.slice(1)],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-cloud px-3 py-2.5">
                      <dt className="text-xs text-ink-mute">{k}</dt>
                      <dd className="tabular font-semibold">{v}</dd>
                    </div>
                  ))}
                  <p className="col-span-3 text-xs text-ink-mute">Demo card. The number shown on the card is a test pattern, not a real card.</p>
                </motion.dl>
              )}
            </AnimatePresence>

            {editing ? (
              <form onSubmit={saveLimit} noValidate className="flex flex-col gap-2">
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  Monthly limit ({card.currency})
                  <input autoFocus inputMode="decimal" value={limitText} onChange={(e) => setLimitText(e.target.value)} className={`${inputClass} tabular`} />
                </label>
                <p role="alert" className="text-sm font-medium text-danger-ink empty:hidden">
                  {limitError}
                </p>
                <div className="flex gap-2.5">
                  <Button type="submit" size="md" className="flex-1">
                    Save limit
                  </Button>
                  <Button type="button" variant="outline" size="md" onClick={() => setEditing(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => {
                  setLimitText((card.limit / 100).toFixed(0));
                  setEditing(true);
                }}
                className="self-start text-sm font-semibold text-electric-deep transition-colors hover:text-ink"
              >
                Change monthly limit
              </button>
            )}
          </div>
        </Panel>

        <Panel title="Spending on this card">
          <TxTable rows={cardTx} compact />
        </Panel>
      </div>

      <Dialog open={creating} onClose={() => setCreating(false)} title="New virtual card">
        <NewCardForm
          name={name}
          onDone={(id) => {
            setCreating(false);
            pick(id);
          }}
        />
      </Dialog>
    </div>
  );
}

function NewCardForm({ name, onDone }: { name: string; onDone: (id: string) => void }) {
  const createCard = useKova((s) => s.createCard);
  const [label, setLabel] = useState("");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [color, setColor] = useState<CardColor>("mint");
  const [limitText, setLimitText] = useState("500");
  const [error, setError] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const limit = parseAmount(limitText);
    if (label.trim().length < 2) return setError("Give the card a name, like “Ads” or “Team travel”.");
    if (!limit) return setError("Enter a monthly limit, like 500.");
    const c = createCard({ label: label.trim(), currency, limit, color });
    onDone(c.id);
  }

  const preview: Card = { id: "preview", label, last4: "0000", expiry: "MM/YY", color, currency, limit: 0, spent: 0, frozen: false };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <PlasticCard card={preview} name={name} />
      <label className="flex flex-col gap-2 text-sm font-semibold">
        Card name
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. Ads, Team travel" maxLength={28} className={inputClass} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Spends from
          <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className={inputClass}>
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} wallet
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Monthly limit
          <input inputMode="decimal" value={limitText} onChange={(e) => setLimitText(e.target.value)} className={`${inputClass} tabular`} />
        </label>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">Colour</legend>
        <div className="flex gap-2.5">
          {(Object.keys(SKIN) as CardColor[]).map((k) => (
            <button
              type="button"
              key={k}
              onClick={() => setColor(k)}
              aria-pressed={color === k}
              className={clsx(
                "flex min-h-11 items-center gap-2 rounded-full border-[1.5px] px-3.5 text-sm font-semibold transition-colors",
                color === k ? "border-midnight" : "border-slate-200 hover:border-midnight",
              )}
            >
              <span className={clsx("h-5 w-5 rounded-full", SKIN[k].bg)} />
              {SKIN[k].name}
            </button>
          ))}
        </div>
      </fieldset>
      <p role="alert" aria-live="polite" className="text-sm font-medium text-danger-ink empty:hidden">
        {error}
      </p>
      <Button type="submit" arrow>
        Create card
      </Button>
    </form>
  );
}
