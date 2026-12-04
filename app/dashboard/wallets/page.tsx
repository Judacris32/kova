import type { Metadata } from "next";
import { Suspense } from "react";
import { WalletsView } from "@/components/dashboard/WalletsView";
import { DashboardSkeleton } from "@/components/dashboard/ui";
import { getSession } from "@/lib/get-session";

export const metadata: Metadata = { title: "Wallets" };

export default async function WalletsPage() {
  const session = await getSession();
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <WalletsView name={session?.name ?? ""} />
    </Suspense>
  );
}
