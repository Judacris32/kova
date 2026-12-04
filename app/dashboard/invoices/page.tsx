import type { Metadata } from "next";
import { InvoicesView } from "@/components/dashboard/InvoicesView";
import { getSession } from "@/lib/get-session";

export const metadata: Metadata = { title: "Invoices" };

export default async function InvoicesPage() {
  const session = await getSession();
  return <InvoicesView name={session?.name ?? ""} email={session?.email ?? ""} />;
}
