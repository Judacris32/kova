"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/auth/AuthShell";
import { DEMO_ACCOUNT, findLocalAccount } from "@/lib/accounts";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const demo = params.get("demo") === "1";
  const next = params.get("next") || "/dashboard";
  const [email, setEmail] = useState(demo ? DEMO_ACCOUNT.email : "");
  const [password, setPassword] = useState(demo ? DEMO_ACCOUNT.password : "");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(payload: Record<string, unknown>) {
    const res = await fetch("/api/auth/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(data.error || "Something went wrong. Please try again.");
    }
    router.replace(next.startsWith("/") ? next : "/dashboard");
    router.refresh();
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) return setError("Enter your email and password.");
    setBusy(true);
    try {
      if (email.trim().toLowerCase() === DEMO_ACCOUNT.email) {
        await signIn({ email, password, remember });
      } else {
        const local = await findLocalAccount(email.trim(), password);
        if (!local) throw new Error("That email and password don’t match.");
        await signIn({ email: local.email, name: local.name, local: true, remember });
      }
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  async function enterDemo() {
    setEmail(DEMO_ACCOUNT.email);
    setPassword(DEMO_ACCOUNT.password);
    setError("");
    setBusy(true);
    try {
      await signIn({ email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password, remember });
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <Field label="Email address">
        <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="you@example.com" aria-invalid={!!error} />
      </Field>
      <Field label="Password">
        <span className="relative flex">
          <input
            type={show ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${inputClass} pr-20`}
            aria-invalid={!!error}
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-2 top-2 h-9 rounded-[10px] bg-electric-ice px-3 text-[13px] font-semibold text-electric-deep transition-colors hover:bg-electric-deep hover:text-white"
          >
            {show ? "Hide" : "Show"}
          </button>
        </span>
      </Field>
      <div className="flex items-center justify-between gap-4 text-sm">
        <label className="flex items-center gap-2 text-ink-soft">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-[18px] w-[18px] accent-mint-deep" />
          Keep me logged in
        </label>
        <span className="text-ink-mute">Demo: no password resets</span>
      </div>
      <p role="alert" aria-live="polite" className="min-h-0 text-sm font-medium text-danger-ink empty:hidden">
        {error}
      </p>
      <Button type="submit" disabled={busy} arrow={!busy}>
        {busy ? "Logging you in…" : "Log in"}
      </Button>
      <div className="flex items-center gap-3.5 text-[13px] text-ink-mute">
        <span className="h-px flex-1 bg-slate-200" />
        or
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <Button type="button" variant="soft" onClick={enterDemo} disabled={busy}>
        Explore with the demo account
      </Button>
      <div className={`rounded-2xl border border-dashed bg-white px-4 py-3.5 text-sm leading-relaxed text-ink-soft ${demo ? "border-mint-deep" : "border-mint-soft"}`}>
        <b className="text-mint-deep">Just looking around?</b> Use <b className="text-ink">{DEMO_ACCOUNT.email}</b> and <b className="text-ink">{DEMO_ACCOUNT.password}</b>. Nothing here is real money.
      </div>
      <p className="text-center text-[15px] text-ink-soft">
        New to Kova?{" "}
        <Link href="/signup" className="font-semibold text-electric-deep transition-colors hover:text-ink">
          Create an account
        </Link>
      </p>
    </form>
  );
}
