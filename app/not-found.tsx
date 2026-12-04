import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-midnight px-6 text-center text-white">
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-mint/20 blur-[120px]" />
      <Logo tone="light" className="absolute left-6 top-6" />
      <span className="font-hand text-3xl text-mint">well, this is awkward</span>
      <h1 className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-6xl">This page took a wrong turn</h1>
      <p className="mt-5 max-w-md text-lg text-slate-300">The link may be old, or the page has moved. Your money is exactly where you left it.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/" arrow>Back to home</ButtonLink>
        <ButtonLink href="/dashboard" variant="outline-light">Go to dashboard</ButtonLink>
      </div>
    </main>
  );
}
