import type { Metadata } from "next";
import { cookies } from "next/headers";
import { SettingsView } from "@/components/dashboard/SettingsView";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const session = await verifySession(cookies().get(SESSION_COOKIE)?.value);
  return <SettingsView name={session?.name ?? ""} email={session?.email ?? ""} />;
}
