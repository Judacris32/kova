import Link from "next/link";
import { notFound } from "next/navigation";

const SECTIONS: Record<string, { title: string; text: string }> = {
  wallets: { title: "Wallets", text: "A full page for each currency, with account details, its own activity and a balance history." },
  invoices: { title: "Invoices", text: "Create, send and track invoices in your client’s currency, from draft to paid." },
  cards: { title: "Cards", text: "Make virtual cards for each project, set limits, and freeze or unfreeze them in a tap." },
};

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export function generateMetadata({ params }: { params: { section: string } }) {
  return { title: SECTIONS[params.section]?.title ?? "Not found" };
}

export default function ComingNext({ params }: { params: { section: string } }) {
  const s = SECTIONS[params.section];
  if (!s) notFound();
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center">
      <span className="font-hand text-3xl text-mint-deep">coming in the next update</span>
      <h1 className="font-display text-3xl font-bold">{s.title}</h1>
      <p className="max-w-sm leading-relaxed text-ink-soft">{s.text}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        <Link href="/dashboard" className="inline-flex min-h-12 items-center rounded-full bg-midnight px-6 font-semibold text-white transition-colors duration-500 hover:bg-mint hover:text-midnight">
          Back to overview
        </Link>
        <Link href="/dashboard/send" className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-midnight px-6 font-semibold transition-colors duration-500 hover:bg-midnight hover:text-white">
          Send money
        </Link>
      </div>
    </div>
  );
}
