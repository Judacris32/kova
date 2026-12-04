import Image from "next/image";
import { Container } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function CtaBanner() {
  return (
    <section className="bg-cloud pb-24 sm:pb-28">
      <Container>
        <Reveal className="relative isolate overflow-hidden rounded-[36px] bg-midnight">
          <Image src="/images/cta-high-five.jpg" alt="Two friends high-fiving over a laptop" fill sizes="(min-width: 1280px) 1200px, 100vw" className="-z-20 object-cover object-[70%_center] sm:object-right" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,15,31,0.92)_0%,rgba(11,15,31,0.80)_60%,rgba(11,15,31,0.55)_100%)] sm:bg-[linear-gradient(90deg,rgba(11,15,31,0.94)_0%,rgba(11,15,31,0.75)_45%,rgba(11,15,31,0.15)_80%)]" />
          <div className="flex max-w-xl flex-col items-start gap-5 px-7 py-16 text-white sm:px-14 sm:py-24">
            <h2 className="font-display text-[34px] font-bold leading-[1.08] tracking-tight sm:text-[46px]">
              Ready to get paid from <span className="text-mint">anywhere?</span>
            </h2>
            <p className="text-lg text-slate-200">Open an account in minutes, or click around the demo first.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/signup" arrow>
                Open a free account
              </ButtonLink>
              <ButtonLink href="/login?demo=1" variant="outline-light">
                Explore the demo
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
