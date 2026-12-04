import { Container, Marker, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ConvertArt, OpenAccountArt, ShareDetailsArt } from "@/components/illustrations/Steps";

const steps = [
  { title: "Open your account", text: "Sign up with your email, scan a photo ID, and you’re in.", Art: OpenAccountArt },
  { title: "Share your details", text: "Send clients your account details in their currency, or a Kova invoice.", Art: ShareDetailsArt },
  { title: "Convert and withdraw", text: "Swap currencies when the rate suits you, then send it to your bank.", Art: ConvertArt },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-28 bg-gradient-to-br from-[#E8FBF3] via-[#F3F7FF] to-[#E6EEFF] px-3 py-20 sm:px-6 sm:py-28">
      <Container className="relative overflow-hidden rounded-[40px] border border-white bg-white/70 px-5 py-16 shadow-soft backdrop-blur sm:px-10 lg:py-20">
        <svg aria-hidden="true" width="300" height="110" viewBox="0 0 300 110" className="absolute -right-4 top-6 hidden md:block">
          <path d="M6 96 C 70 40, 130 60, 170 70 S 250 10, 292 52" stroke="#20DFA8" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray="7 9" />
        </svg>
        <SectionHeading
          kicker="How it works"
          title={
            <>
              Up and running in <Marker>an afternoon</Marker>
            </>
          }
          intro="No branch visits, no paperwork in the post. Everything happens from your laptop or phone."
        />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map(({ title, text, Art }) => (
            <StaggerItem key={title}>
              <article className="group h-full rounded-[28px] bg-white p-3.5 shadow-[0_12px_40px_rgba(11,15,31,0.07)] transition-transform duration-500 hover:-translate-y-1.5">
                <div className="overflow-hidden rounded-[20px] [&_svg]:transition-transform [&_svg]:duration-700 group-hover:[&_svg]:scale-[1.04]">
                  <Art />
                </div>
                <div className="flex flex-col gap-2.5 px-3.5 pb-3.5 pt-6">
                  <h3 className="font-display text-[22px] font-bold">{title}</h3>
                  <p className="leading-relaxed text-ink-soft">{text}</p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
