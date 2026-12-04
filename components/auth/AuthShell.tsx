import Image from "next/image";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";

export function AuthShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main className="grid min-h-screen bg-cloud lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 sm:px-10 lg:px-14 lg:py-10">
        <Logo />
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center gap-7 py-12">
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[34px] font-bold tracking-tight sm:text-[38px]">{title}</h1>
            <p className="text-ink-soft">{intro}</p>
          </div>
          {children}
        </div>
      </div>

      <aside className="relative isolate hidden min-h-screen flex-col justify-between overflow-hidden bg-midnight p-14 text-white lg:flex">
        <Image src="/images/login-balcony.jpg" alt="A woman checking a payment on her phone on a city balcony at dusk" fill priority sizes="50vw" className="-z-20 object-cover object-[35%_center]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,15,31,0.85)_0%,rgba(11,15,31,0.25)_45%,rgba(11,15,31,0.6)_100%)]" />
        <div className="flex max-w-md flex-col gap-4">
          <h2 className="font-display text-[44px] font-bold leading-[1.08] tracking-tight">
            Your clients pay. <span className="text-mint">Kova</span> does the rest.
          </h2>
          <p className="text-[17px] text-slate-200">Check what came in, from wherever you are.</p>
        </div>
        <div className="flex w-[330px] items-center gap-3 self-end rounded-[18px] bg-white p-4 text-ink shadow-lift">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-tint font-bold text-mint-deep">↙</span>
          <span className="flex flex-1 flex-col">
            <b className="text-[15px]">Payment received</b>
            <span className="text-[13px] text-ink-soft">Northwind Studio · just now</span>
          </span>
          <b className="text-mint-deep">+$3,200</b>
        </div>
      </aside>
    </main>
  );
}

export function Field({
  label,
  error,
  children,
  hint,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold">
      {label}
      {children}
      {hint && !error && <span className="text-[13px] font-normal text-ink-mute">{hint}</span>}
      {error && <span className="text-[13px] font-medium text-danger-ink">{error}</span>}
    </label>
  );
}

export const inputClass =
  "h-[52px] w-full rounded-[14px] border-[1.5px] border-slate-300 bg-white px-4 text-base font-medium text-ink outline-none transition-[border-color,box-shadow] placeholder:font-normal placeholder:text-slate-400 focus:border-electric focus:shadow-[0_0_0_4px_#EAF0FF] aria-[invalid=true]:border-danger";
