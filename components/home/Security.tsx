import { Container } from "@/components/ui/Section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { securityItems } from "@/content/home";

export function Security() {
  return (
    <section id="security" className="relative scroll-mt-28 overflow-hidden bg-midnight py-24 text-white sm:py-32">
      <svg aria-hidden="true" viewBox="0 0 600 600" className="absolute -right-40 -top-56 h-[640px] w-[640px]">
        <g fill="none" stroke="#20DFA8" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="3 9">
          {[80, 150, 220, 290].map((r) => (
            <circle key={r} cx="300" cy="300" r={r} />
          ))}
        </g>
      </svg>
      <svg aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[200px] w-full">
        <defs>
          <linearGradient id="sec-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#20DFA8" stopOpacity="0.55" />
            <stop offset="0.45" stopColor="#087F65" stopOpacity="0.15" />
            <stop offset="1" stopColor="#20DFA8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 90 C 260 60, 420 200, 760 190 C 1040 180, 1220 120, 1440 150 V220 H0 Z" fill="url(#sec-wave)" />
        <path d="M0 120 C 280 90, 460 220, 800 210" stroke="#20DFA8" strokeOpacity="0.6" strokeWidth="2" fill="none" />
      </svg>

      <Container className="relative grid items-center gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal className="relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="absolute inset-0 rounded-full border border-mint/20 bg-[radial-gradient(circle,#13233F_0%,#0D1528_70%)]" />
          <svg viewBox="0 0 400 400" role="img" aria-label="A glowing shield with a padlock" className="absolute inset-0 h-full w-full drop-shadow-[0_0_24px_rgba(32,223,168,0.55)]">
            <defs>
              <linearGradient id="sec-shield" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#5BF5C6" />
                <stop offset="1" stopColor="#14B88A" />
              </linearGradient>
            </defs>
            <path d="M200 70 L300 108 V200 C300 262 256 306 200 330 C144 306 100 262 100 200 V108 Z" fill="#0B0F1F" stroke="url(#sec-shield)" strokeWidth="22" strokeLinejoin="round" />
            <path d="M174 196 v-22 a26 26 0 0 1 52 0 v22" stroke="url(#sec-shield)" strokeWidth="14" fill="none" />
            <rect x="160" y="192" width="80" height="66" rx="16" fill="url(#sec-shield)" />
            <circle cx="200" cy="218" r="9" fill="#0B0F1F" />
            <rect x="196" y="222" width="8" height="18" rx="4" fill="#0B0F1F" />
          </svg>
          <div className="absolute bottom-[8%] right-[2%] flex w-[170px] flex-col items-center gap-2 rounded-[22px] bg-white px-4 py-5 text-ink shadow-[0_0_0_2px_rgba(32,223,168,0.6),0_20px_50px_rgba(0,0,0,0.4)]">
            <span className="text-sm text-ink-soft">Your code</span>
            <b className="tabular font-display text-[30px] tracking-wide">482 913</b>
            <span className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <span className="block h-full w-[70%] bg-mint" />
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-7">
          <Reveal className="flex flex-col items-start gap-6">
            <span className="flex items-center gap-2.5 rounded-full border-2 border-mint px-5 py-2 text-[17px] font-semibold text-mint">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Security
            </span>
            <h2 className="font-display text-[40px] font-bold leading-[1.05] tracking-tight sm:text-[52px] xl:text-[56px]">
              Your money, <span className="text-mint">locked down</span>
            </h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {securityItems.map((c) => (
              <StaggerItem key={c.title}>
                <div className="flex h-full items-start gap-4 rounded-[22px] border border-slate-400/20 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5 transition-colors duration-500 hover:border-mint/40">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-mint/25 bg-[#111A2E] text-mint">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={c.icon} />
                    </svg>
                  </span>
                  <span className="flex flex-col gap-1.5">
                    <b className="font-display text-xl">{c.title}</b>
                    <span className="text-[15px] leading-relaxed text-[#A5B4CB]">{c.text}</span>
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
