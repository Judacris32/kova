import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Section";
import { navLinks } from "@/content/home";

export function Footer() {
  return (
    <footer className="bg-midnight pb-10 pt-20 text-mist">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          <div className="flex max-w-xs flex-col gap-4">
            <Logo tone="light" />
            <p className="leading-relaxed">Global accounts for people who work across borders.</p>
          </div>
          <div className="grid grid-cols-2 gap-12 text-[15px] sm:gap-20">
            <div className="flex flex-col gap-3">
              <b className="text-white">Explore</b>
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className="transition-colors hover:text-mint">
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <b className="text-white">Your account</b>
              <Link href="/signup" className="transition-colors hover:text-mint">Open an account</Link>
              <Link href="/login" className="transition-colors hover:text-mint">Log in</Link>
              <Link href="/login?demo=1" className="transition-colors hover:text-mint">Try the demo</Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-midnight-700 pt-6 text-sm sm:flex-row">
          <span>© {new Date().getFullYear()} Kova. A concept product designed and built by JayDev Studio.</span>
          <span>Kova is not a bank and does not hold real money.</span>
        </div>
      </Container>
    </footer>
  );
}
