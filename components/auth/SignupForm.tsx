"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, inputClass } from "@/components/auth/AuthShell";
import { DEMO_ACCOUNT, saveLocalAccount } from "@/lib/accounts";

type Errors = Partial<Record<"name" | "email" | "password" | "form", string>>;

export function SignupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Enter a valid email address.";
    else if (email.trim().toLowerCase() === DEMO_ACCOUNT.email) e.email = "That’s the shared demo login. Use the log in page for it.";
    if (password.length < 8) e.password = "Use at least 8 characters.";
    return e;
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      await saveLocalAccount(name.trim(), email.trim(), password);
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), name: name.trim(), local: true }),
      });
      if (!res.ok) throw new Error("We couldn’t create your account. Please try again.");
      router.replace("/dashboard?welcome=1");
      router.refresh();
    } catch (err) {
      setErrors({ form: (err as Error).message });
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <Field label="Full name" error={errors.name}>
        <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Maya Collins" aria-invalid={!!errors.name} />
      </Field>
      <Field label="Email address" error={errors.email}>
        <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="you@example.com" aria-invalid={!!errors.email} />
      </Field>
      <Field label="Password" error={errors.password} hint="At least 8 characters. This is a demo, so please don’t reuse a real password.">
        <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} aria-invalid={!!errors.password} />
      </Field>
      <p role="alert" aria-live="polite" className="text-sm font-medium text-danger-ink empty:hidden">
        {errors.form}
      </p>
      <Button type="submit" disabled={busy} arrow={!busy}>
        {busy ? "Setting things up…" : "Create my account"}
      </Button>
      <p className="rounded-2xl bg-electric-ice px-4 py-3.5 text-sm leading-relaxed text-ink-soft">
        Your account is saved in this browser only, with sample balances to play with. No real money, no real bank details.
      </p>
      <p className="text-center text-[15px] text-ink-soft">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-electric-deep transition-colors hover:text-ink">
          Log in
        </Link>
      </p>
    </form>
  );
}
