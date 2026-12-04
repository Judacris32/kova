import type { Metadata } from "next";
import { CardsView } from "@/components/dashboard/CardsView";
import { getSession } from "@/lib/get-session";

export const metadata: Metadata = { title: "Cards" };

export default async function CardsPage() {
  const session = await getSession();
  return <CardsView name={session?.name ?? ""} />;
}
