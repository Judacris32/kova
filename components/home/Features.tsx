import { Container, SectionHeading } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Flag } from "@/components/illustrations/Flags";
import type { Currency } from "@/lib/money";

const card = "h-full rounded-[28px] border border-white bg-white/85 p-3.5 shadow-soft transition-transform duration-500 hover:-translate-y-1";
const pill = "self-start rounded-full px-3 py-1 text-[13px] font-semibold";

function Contactless({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y} q6 8 0 16 M${x + 8} ${y - 4} q10 12 0 24 M${x + 16} ${y - 8} q14 16 0 32`}
      stroke="#0B0F1F"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
    />
  );
}

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-28 overflow-hidden bg-gradient-to-br from-[#EEF4FF] via-[#F4F8FF] to-[#E8FBF4] py-24 sm:py-28">
      <div aria-hidden="true" className="absolute -left-40 -top-52 h-[420px] w-[420px] rounded-full bg-[#DDF7EE]" />
      <div aria-hidden="true" className="absolute -bottom-44 -right-36 h-[360px] w-[360px] rounded-full bg-[#DDF7EE]" />
      <Container className="relative">
        <SectionHeading
          kicker="What you get"
          title={
            <>
              Everything your money needs, <em className="font-display italic text-mint-deep">in one place</em>
            </>
          }
        />
        <Stagger className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Wallets */}
          <StaggerItem className="lg:col-span-2">
            <article className={`${card} flex flex-col gap-3.5`}>
              <div className="flex flex-col gap-2 md:flex-row md:items-center">
                <div className="overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_20%_110%,#0E6B52_0%,#0B0F1F_55%)] md:w-[56%]">
                  <svg viewBox="0 0 400 230" role="img" aria-label="A mint US dollar card in front of a lavender card" className="block h-auto w-full">
                    <defs>
                      <linearGradient id="wl-sheen" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.35" />
                        <stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <g transform="rotate(-10 200 120)">
                      <rect x="70" y="52" width="230" height="140" rx="20" fill="#C9D3FF" />
                    </g>
                    <g transform="rotate(-4 200 120)">
                      <rect x="104" y="46" width="240" height="148" rx="22" fill="#20DFA8" />
                      <rect x="104" y="46" width="240" height="148" rx="22" fill="url(#wl-sheen)" />
                      <text x="128" y="86" fontFamily="Sora, sans-serif" fontSize="17" fontWeight="700" fill="#0B0F1F">USD</text>
                      <text x="128" y="160" fontFamily="Sora, sans-serif" fontSize="34" fontWeight="700" fill="#0B0F1F">$12,940</text>
                      <Contactless x={306} y={74} />
                    </g>
                  </svg>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <span className={`${pill} bg-mint-tint text-mint-deep`}>Wallets</span>
                  <h3 className="font-display text-[28px] font-bold leading-tight">Four currencies, one balance</h3>
                  <p className="leading-relaxed text-ink-soft">Keep what you earn in the currency you earned it, and still see the total in one number.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 px-1 pb-1">
                {(["USD", "GBP", "EUR", "CAD"] as Currency[]).map((c) => (
                  <span key={c} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-2 pl-2 pr-4 text-[15px] font-semibold shadow-[0_4px_12px_rgba(11,15,31,0.05)]">
                    <Flag currency={c} />
                    {c}
                  </span>
                ))}
              </div>
            </article>
          </StaggerItem>

          {/* Invoices */}
          <StaggerItem>
            <article className={`${card} flex flex-col`}>
              <svg viewBox="0 0 300 200" role="img" aria-label="A phone showing an invoice stamped paid" className="h-auto w-full rounded-[20px]">
                <defs>
                  <linearGradient id="inv-bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#D9F8EC" />
                    <stop offset="1" stopColor="#EAF0FF" />
                  </linearGradient>
                </defs>
                <rect width="300" height="200" fill="url(#inv-bg)" />
                <rect x="80" y="14" width="140" height="210" rx="24" fill="#0B0F1F" />
                <rect x="86" y="20" width="128" height="200" rx="19" fill="#FFFFFF" />
                <rect x="132" y="26" width="36" height="8" rx="4" fill="#0B0F1F" />
                <text x="100" y="62" fontFamily="Sora, sans-serif" fontSize="15" fontWeight="700" fill="#0B0F1F">Invoice</text>
                <rect x="100" y="76" width="96" height="6" rx="3" fill="#E2E8F0" />
                <rect x="100" y="90" width="76" height="6" rx="3" fill="#E2E8F0" />
                <rect x="100" y="104" width="56" height="6" rx="3" fill="#E2E8F0" />
                <rect x="100" y="138" width="100" height="1.5" fill="#CBD5E1" />
                <text x="100" y="160" fontFamily="Inter, sans-serif" fontSize="12" fill="#475569">Total</text>
                <text x="200" y="160" textAnchor="end" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="700" fill="#0B0F1F">$3,200</text>
                <g transform="rotate(-14 222 108)">
                  <rect x="176" y="90" width="92" height="38" rx="8" fill="#FFFFFF" stroke="#087F65" strokeWidth="3.5" />
                  <text x="222" y="117" textAnchor="middle" fontFamily="Sora, sans-serif" fontSize="20" fontWeight="700" fill="#087F65">PAID</text>
                </g>
              </svg>
              <div className="flex flex-col gap-2 px-2.5 pb-2.5 pt-5">
                <h3 className="font-display text-[22px] font-bold">Invoices that get paid</h3>
                <p className="leading-relaxed text-ink-soft">Send one in a minute and watch it go from sent to paid.</p>
              </div>
            </article>
          </StaggerItem>

          {/* Convert */}
          <StaggerItem>
            <article className={`${card} flex flex-col`}>
              <div className="relative flex flex-col gap-2.5 rounded-[20px] bg-electric-ice px-6 py-6">
                {[
                  { label: "You send", value: "$1,000.00", c: "USD" as Currency },
                  { label: "They get", value: "£790.00", c: "GBP" as Currency },
                ].map((r) => (
                  <div key={r.label} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-[0_6px_16px_rgba(11,15,31,0.05)]">
                    <span className="flex flex-col">
                      <span className="text-xs text-ink-soft">{r.label}</span>
                      <b className="tabular text-xl">{r.value}</b>
                    </span>
                    <Flag currency={r.c} size={28} />
                  </div>
                ))}
                <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-electric-ice bg-midnight font-bold text-mint">
                  ⇅
                </span>
              </div>
              <div className="flex flex-col gap-2 px-2.5 pb-2.5 pt-5">
                <h3 className="font-display text-[22px] font-bold">Convert at the rate you see</h3>
                <p className="leading-relaxed text-ink-soft">The rate and fee are on screen before you confirm.</p>
              </div>
            </article>
          </StaggerItem>

          {/* Cards */}
          <StaggerItem className="lg:col-span-2">
            <article className={`${card} flex flex-col items-center gap-2 md:flex-row`}>
              <svg viewBox="0 0 420 210" role="img" aria-label="A navy and a mint virtual card, one marked frozen" className="h-auto w-full rounded-[20px] md:w-[58%]">
                <defs>
                  <linearGradient id="vc-bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#E3FAF1" />
                    <stop offset="1" stopColor="#EEF4FF" />
                  </linearGradient>
                </defs>
                <rect width="420" height="210" fill="url(#vc-bg)" />
                <g transform="rotate(-10 180 110)">
                  <rect x="70" y="58" width="200" height="124" rx="16" fill="#0B0F1F" />
                  <text x="92" y="92" fontFamily="Sora, sans-serif" fontSize="17" fontWeight="700" fill="#FFFFFF">Kova</text>
                  <text x="92" y="160" fontFamily="Inter, sans-serif" fontSize="15" fill="#94A3B8">•••• 2290</text>
                </g>
                <g transform="rotate(8 250 110)">
                  <rect x="160" y="54" width="210" height="130" rx="18" fill="#20DFA8" />
                  <text x="184" y="90" fontFamily="Sora, sans-serif" fontSize="18" fontWeight="700" fontStyle="italic" fill="#0B0F1F">Kova</text>
                  <text x="184" y="162" fontFamily="Inter, sans-serif" fontSize="16" fontWeight="600" fill="#0B0F1F">•••• 4417</text>
                  <Contactless x={330} y={76} />
                </g>
                <rect x="254" y="16" width="112" height="34" rx="17" fill="#FFFFFF" stroke="#477BFF" strokeWidth="2" />
                <path d="M276 25 v16 M269 29 l14 8 M283 29 l-14 8" stroke="#477BFF" strokeWidth="2" strokeLinecap="round" />
                <text x="294" y="38" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#2C5BD9">Frozen</text>
              </svg>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <span className={`${pill} bg-electric-ice text-electric-deep`}>Cards</span>
                <h3 className="font-display text-[28px] font-bold leading-tight">Virtual cards</h3>
                <p className="leading-relaxed text-ink-soft">One card per project or subscription, each with its own limit. Freeze it in a tap.</p>
              </div>
            </article>
          </StaggerItem>

          {/* Alerts */}
          <StaggerItem className="lg:col-span-3">
            <article className="flex flex-col items-center justify-between gap-8 rounded-[28px] bg-[radial-gradient(circle_at_75%_120%,#0E6B52_0%,#0B0F1F_55%)] px-6 py-10 text-white sm:px-12 md:flex-row">
              <div className="flex max-w-md flex-col gap-4">
                <span className="flex items-center gap-2 self-start rounded-full border-[1.5px] border-mint px-3.5 py-1.5 text-sm font-semibold text-mint">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                  </svg>
                  Alerts
                </span>
                <h3 className="font-display text-[34px] font-bold leading-[1.08] tracking-tight sm:text-[42px]">
                  Know the moment <span className="text-mint">money moves</span>
                </h3>
                <p className="text-[17px] leading-relaxed text-[#A5B4CB]">A notification for every payment in or out, so you never refresh your banking app again.</p>
              </div>
              <div className="flex w-full max-w-[470px] flex-col gap-2.5 rounded-[30px] border-[1.5px] border-mint/45 bg-white/[0.06] p-4 shadow-glow">
                {[
                  { icon: "↓", iconBg: "bg-mint-deep", bg: "bg-white", title: "Payment received", sub: "Northwind Studio", amount: <b className="text-mint-deep">+$3,200</b> },
                  { icon: "↑", iconBg: "bg-mist", bg: "bg-[#EEF2F8]", title: "Card payment", sub: "Software subscription", amount: <b>−£45.00</b> },
                  {
                    icon: "✓",
                    iconBg: "bg-ink-mute",
                    bg: "bg-slate-200",
                    title: "Invoice paid",
                    sub: "INV-2045 · Bluebird Media",
                    amount: <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mint-deep text-sm text-white">✓</span>,
                  },
                ].map((n) => (
                  <div key={n.title} className={`flex items-center gap-3 rounded-2xl ${n.bg} px-4 py-3 text-ink`}>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full ${n.iconBg} font-bold text-white`}>{n.icon}</span>
                    <span className="flex flex-1 flex-col">
                      <b className="text-[15px]">{n.title}</b>
                      <span className="text-[13px] text-ink-soft">{n.sub}</span>
                    </span>
                    {n.amount}
                  </div>
                ))}
              </div>
            </article>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
