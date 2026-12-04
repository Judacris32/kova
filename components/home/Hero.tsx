"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { heroSlides } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { EASE } from "@/components/motion/Reveal";

const DURATION = 6500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const slide = heroSlides[index];

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % heroSlides.length), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, reduce]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Kova highlights"
      className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-midnight text-white sm:min-h-[800px] lg:h-[100svh] lg:max-h-[900px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((s, i) => (
        <motion.div
          key={s.image}
          aria-hidden={i !== index}
          className="absolute inset-0 -z-20"
          initial={false}
          animate={{ opacity: i === index ? 1 : 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={{ scale: i === index && !reduce ? 1 : 1.1 }}
            transition={{ duration: i === index ? 8 : 0, ease: "easeOut" }}
          >
            <Image
              src={s.image}
              alt={i === index ? s.alt : ""}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: s.position }}
            />
          </motion.div>
        </motion.div>
      ))}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,15,31,0.62)_0%,rgba(11,15,31,0.40)_45%,rgba(11,15,31,0.85)_100%)]" />

      <div className="mx-auto w-full max-w-4xl px-5 pb-40 pt-36 text-center sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div key={index} className="flex flex-col items-center gap-6" exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="glass inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold"
            >
              <span className="h-2 w-2 rounded-full bg-mint" />
              {slide.chip}
            </motion.span>
            <h1 className="font-display text-[42px] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[76px]">
              {[slide.pre, slide.accent, "\n", slide.line2].map((part, i) =>
                part === "\n" ? (
                  <br key={i} />
                ) : (
                  <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
                    <motion.span
                      className={i === 1 ? "inline-block text-mint" : "inline-block"}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.08 }}
                    >
                      {part}
                      {i < 2 ? " " : ""}
                    </motion.span>
                  </span>
                ),
              )}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
              className="max-w-xl text-lg leading-relaxed text-slate-200 sm:text-[19px]"
            >
              {slide.sub}
            </motion.p>
          </motion.div>
        </AnimatePresence>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE, delay: 0.5 }} className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/signup" arrow>
            Open a free account
          </ButtonLink>
          <ButtonLink href="/login?demo=1" variant="outline-light">
            Explore the demo
          </ButtonLink>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
        className="absolute bottom-28 left-[max(20px,calc(50%-600px))] hidden w-[320px] items-center gap-3 rounded-[18px] bg-white/95 p-3.5 text-ink shadow-lift md:flex"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint-tint font-bold text-mint-deep">↙</span>
        <span className="flex flex-1 flex-col">
          <b className="text-sm">Payment received</b>
          <span className="whitespace-nowrap text-[13px] text-ink-soft">Northwind Studio · just now</span>
        </span>
        <b className="text-sm text-mint-deep">+$3,200</b>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
        className="absolute bottom-36 right-[max(20px,calc(50%-600px))] hidden flex-col gap-1 rounded-[18px] border border-white/20 bg-midnight/70 px-5 py-3.5 backdrop-blur-md md:flex"
      >
        <span className="text-[13px] text-mist">Total balance</span>
        <b className="tabular text-2xl">$25,077.73</b>
      </motion.div>

      <div className="absolute inset-x-0 bottom-9 flex justify-center gap-2.5">
        {heroSlides.map((s, i) => (
          <button
            key={s.image}
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            className="relative flex h-11 items-center"
          >
            <span className={`relative block h-2 overflow-hidden rounded-full bg-white/40 transition-all duration-500 ${i === index ? "w-12" : "w-3"}`}>
              {i === index && (
                <motion.span
                  key={`${index}-${paused}`}
                  className="absolute inset-y-0 left-0 bg-mint"
                  initial={{ width: reduce ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: paused || reduce ? 0 : DURATION / 1000, ease: "linear" }}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
