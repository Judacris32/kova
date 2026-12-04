"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container, SectionHeading } from "@/components/ui/Section";
import { faqs } from "@/content/home";
import { EASE } from "@/components/motion/Reveal";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="help" className="scroll-mt-28 bg-cloud py-24 sm:py-28">
      <Container className="max-w-3xl">
        <SectionHeading kicker="Good questions" kickerTone="blue" title="Things people usually ask" />
        <div className="mt-12 flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`overflow-hidden rounded-[20px] border bg-white transition-colors duration-300 ${isOpen ? "border-mint" : "border-slate-200"}`}>
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex min-h-16 w-full items-center justify-between gap-4 px-6 py-4 text-left text-[17px] font-semibold text-ink transition-colors hover:text-electric-deep"
                  >
                    {f.q}
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg transition-all duration-500 ${isOpen ? "rotate-45 bg-mint" : "bg-electric-ice"}`}>+</span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p className="px-6 pb-6 leading-relaxed text-ink-soft">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
