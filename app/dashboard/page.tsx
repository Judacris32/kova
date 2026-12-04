import { Suspense } from "react";
import { cookies } from "next/headers";
import { Overview } from "@/components/dashboard/Overview";
import { DashboardSkeleton } from "@/components/dashboard/ui";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export default async function DashboardPage() {
  const session = await verifySession(cookies().get(SESSION_COOKIE)?.value);
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Overview name={session?.name ?? "there"} />
    </Suspense>
  );
}
