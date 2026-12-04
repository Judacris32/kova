import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { people } from "@/content/home";

export function WhoItsFor() {
  return (
    <section id="who-its-for" className="scroll-mt-28 bg-white py-24 sm:py-28">
      <Container>
        <SectionHeading
          kicker="Who it’s for"
          title={
            <>
              Made for people who work <span className="text-mint-deep">across borders</span>
            </>
          }
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {people.map((p) => (
            <StaggerItem key={p.tag}>
              <article className="group h-full overflow-hidden rounded-[28px] border border-slate-200 bg-cloud transition-shadow duration-500 hover:shadow-lift">
                <div className="relative h-72 overflow-hidden bg-midnight">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-ink">{p.tag}</span>
                </div>
                <div className="flex flex-col gap-2.5 p-7">
                  <span className="h-1 w-9 rounded bg-mint" />
                  <h3 className="font-display text-[22px] font-bold">{p.title}</h3>
                  <p className="leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
