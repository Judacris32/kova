"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { useKova, type Transaction } from "@/lib/store";
import { CURRENCIES, formatMoney, parseAmount, type Currency } from "@/lib/money";
import { useHydrated } from "@/lib/useHydrated";
import { Flag } from "@/components/illustrations/Flags";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/components/auth/AuthShell";
import { initials } from "./Shell";
import { DashboardSkeleton, PageHeader, Panel } from "./ui";
import { EASE } from "@/components/motion/Reveal";

type Step = "form" | "review" | "done";

export function SendForm() {
  const ready = useHydrated();
  const { recipients, balances, send } = useKova();
  const [step, setStep] = useState<Step>("form");
  const [recipientId, setRecipientId] = useState("");
  const [currency, setCurrency] = useState<Currency>("GBP");
  const [amountText, setAmountText] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Transaction | null>(null);

  if (!ready) return <DashboardSkeleton />;

  const recipient = recipients.find((r) => r.id === recipientId);
  const amount = parseAmount(amountText);

  function pickRecipient(id: string) {
    setRecipientId(id);
    const r = recipients.find((x) => x.id === id);
    if (r) setCurrency(r.currency);
    setError("");
  }

  function review(e: FormEvent) {
    e.preventDefault();
    if (!recipient) return setError("Choose who you are sending to.");
    if (!amount) return setError("Enter an amount, like 250 or 250.50.");
    if (amount > balances[currency]) return setError(`You have ${formatMoney(balances[currency], currency)} in this wallet.`);
    setError("");
    setStep("review");
  }

  function confirm() {
    const res = send({ recipientId, currency, amount: amount!, note: note.trim() });
    if (typeof res === "string") {
      setError(res);
      setStep("form");
      return;
    }
    setResult(res);
    setStep("done");
  }

  function again() {
    setStep("form");
    setRecipientId("");
    setAmountText("");
    setNote("");
    setResult(null);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Send money" intro="Pay a contractor or friend in their own currency." />
      <AnimatePresence mode="wait">
        {step === "form" && (
          <motion.form key="form" onSubmit={review} noValidate initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: EASE }}>
            <Panel className="flex flex-col gap-6">
              <fieldset>
                <legend className="mb-3 text-sm font-semibold">Who are you paying?</legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {recipients.map((r) => (
                    <button
                      type="button"
                      key={r.id}
                      onClick={() => pickRecipient(r.id)}
                      aria-pressed={recipientId === r.id}
                      className={clsx(
                        "flex items-center gap-3 rounded-2xl border-[1.5px] p-3 text-left transition-colors duration-300",
                        recipientId === r.id ? "border-mint-deep bg-mint-tint" : "border-slate-200 hover:border-midnight",
                      )}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-ice font-bold text-electric-deep">{initials(r.name)}</span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <b className="truncate text-[15px]">{r.name}</b>
                        <span className="text-[13px] text-ink-mute">
                          {r.country} · {r.account}
                        </span>
                      </span>
                      <Flag currency={r.currency} size={22} />
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  Amount
                  <input inputMode="decimal" value={amountText} onChange={(e) => setAmountText(e.target.value)} placeholder="0.00" className={`${inputClass} tabular text-xl`} />
                  <span className="text-[13px] font-normal text-ink-mute">Available: {formatMoney(balances[currency], currency)}</span>
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold">
                  From wallet
                  <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className={`${inputClass} pr-10`}>
                    {CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} · {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-2 text-sm font-semibold">
                Note for them <span className="font-normal text-ink-mute">(optional)</span>
                <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={40} placeholder="e.g. Logo project, March" className={inputClass} />
              </label>

              <p role="alert" aria-live="polite" className="text-sm font-medium text-danger-ink empty:hidden">
                {error}
              </p>
              <Button type="submit" arrow>
                Review payment
              </Button>
            </Panel>
          </motion.form>
        )}

        {step === "review" && recipient && amount && (
          <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease: EASE }}>
            <Panel className="flex flex-col gap-5">
              <h2 className="font-display text-xl font-bold">Check the details</h2>
              <dl className="flex flex-col divide-y divide-slate-100 rounded-2xl bg-cloud px-5">
                {[
                  ["To", `${recipient.name} · ${recipient.account}`],
                  ["They get", formatMoney(amount, currency)],
                  ["Fee", "Free"],
                  ["Arrives", "Usually within a day"],
                  ...(note.trim() ? [["Note", note.trim()]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3.5">
                    <dt className="text-ink-soft">{k}</dt>
                    <dd className="tabular text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button onClick={confirm} arrow className="flex-1">
                  Send {formatMoney(amount, currency)}
                </Button>
                <Button variant="outline" onClick={() => setStep("form")}>
                  Edit
                </Button>
              </div>
            </Panel>
          </motion.div>
        )}

        {step === "done" && result && (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }}>
            <Panel className="flex flex-col items-center gap-4 py-10 text-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-mint text-midnight"
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              </motion.span>
              <h2 className="font-display text-2xl font-bold">Money’s on its way</h2>
              <p className="max-w-sm text-ink-soft">
                {formatMoney(-result.amount, result.currency)} to {result.title}. We’ll mark it complete once it lands.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <Button onClick={again} variant="outline">
                  Send another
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
