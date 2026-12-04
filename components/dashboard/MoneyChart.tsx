"use client";

import { motion } from "framer-motion";
import { formatMoney } from "@/lib/money";
import { EASE } from "@/components/motion/Reveal";

type Month = { label: string; inn: number; out: number };

export function MoneyChart({ data }: { data: Month[] }) {
  const max = Math.max(...data.flatMap((m) => [m.inn, m.out]), 1);
  return (
    <div>
      <div className="mb-4 flex gap-4 text-[13px] text-ink-soft">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-mint" />
          Money in
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-electric" />
          Money out
        </span>
      </div>
      <div role="img" aria-label={`Money in and out over the last ${data.length} months, in US dollars`} className="grid h-48 grid-cols-6 items-end gap-3 sm:gap-5">
        {data.map((m, i) => (
          <div key={m.label} className="group flex h-full flex-col items-center justify-end gap-2">
            <div className="relative flex h-[170px] w-full items-end justify-center gap-1.5">
              <span className={`pointer-events-none invisible absolute -top-2 z-10 -translate-y-full whitespace-nowrap rounded-lg bg-midnight px-2.5 py-1.5 text-[11px] text-white opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 ${i < 2 ? "left-0" : i > data.length - 3 ? "right-0" : "left-1/2 -translate-x-1/2"}`}>
                In {formatMoney(m.inn, "USD")} · Out {formatMoney(m.out, "USD")}
              </span>
              <motion.span
                className="w-[38%] max-w-6 rounded-t-md bg-mint"
                initial={{ height: 0 }}
                animate={{ height: `${(m.inn / max) * 100}%` }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
              />
              <motion.span
                className="w-[38%] max-w-6 rounded-t-md bg-electric"
                initial={{ height: 0 }}
                animate={{ height: `${(m.out / max) * 100}%` }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 + 0.05 }}
              />
            </div>
            <span className={`text-xs ${i === data.length - 1 ? "font-semibold text-ink" : "text-ink-mute"}`}>{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
