"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import clsx from "clsx";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { navLinks } from "@/content/home";
import { EASE } from "@/components/motion/Reveal";

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > 400 && y > prev && !open);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = !solid; // over the dark hero photo

  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-mint to-electric" />
      <motion.header
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5"
      >
        <nav
          aria-label="Main"
          className={clsx(
            "mx-auto flex max-w-site items-center justify-between gap-4 rounded-[22px] border py-2.5 pl-5 pr-2.5 transition-all duration-500",
            light ? "glass border-white/20" : "border-slate-200 bg-white/90 shadow-lift backdrop-blur-xl",
          )}
        >
          <Logo tone={light ? "light" : "dark"} />
          <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHover(null)}>
            {navLinks.map((l) => (
              <li key={l.href} className="relative">
                <Link
                  href={l.href}
                  onMouseEnter={() => setHover(l.href)}
                  className={clsx(
                    "relative z-10 block rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors duration-300",
                    light ? "text-white hover:text-midnight" : "text-ink hover:text-midnight",
                  )}
                >
                  {l.label}
                </Link>
                {hover === l.href && (
                  <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className={clsx("absolute inset-0 rounded-full", light ? "bg-white" : "bg-mint-soft")} />
                )}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className={clsx("hidden rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors duration-300 sm:block", light ? "text-white hover:text-mint" : "text-ink hover:text-electric-deep")}
            >
              Log in
            </Link>
            <ButtonLink href="/signup" variant={light ? "mint" : "dark"} arrow size="md" className="hidden !py-1.5 sm:inline-flex">
              Open account
            </ButtonLink>
            <button
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={clsx(
                "min-h-11 rounded-full px-5 text-[15px] font-semibold transition-colors duration-300 lg:hidden",
                light ? "bg-white text-midnight hover:bg-mint" : "bg-midnight text-white hover:bg-mint hover:text-midnight",
              )}
            >
              Menu
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-[70] flex flex-col bg-midnight px-6 pb-10 pt-5 text-white"
          >
            <div className="flex items-center justify-between">
              <Logo tone="light" />
              <button onClick={() => setOpen(false)} className="min-h-11 rounded-full bg-white px-5 font-semibold text-midnight transition-colors hover:bg-mint">
                Close
              </button>
            </div>
            <ul className="mt-14 flex flex-col gap-2">
              {navLinks.map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: EASE }}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block py-2 font-display text-4xl font-bold transition-colors hover:text-mint">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-3">
              <ButtonLink href="/signup" arrow onClick={() => setOpen(false)}>
                Open a free account
              </ButtonLink>
              <ButtonLink href="/login" variant="outline-light" onClick={() => setOpen(false)}>
                Log in
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
