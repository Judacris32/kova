"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useKova } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Dialog } from "./Dialog";
import { initials } from "./Shell";
import { PageHeader, Panel } from "./ui";

export function SettingsView({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const reset = useKova((s) => s.reset);
  const [confirm, setConfirm] = useState(false);
  const [notice, setNotice] = useState("");

  async function logout() {
    await fetch("/api/auth/session", { method: "DELETE" });
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Settings" intro="Your profile and demo controls." />
      <div className="flex flex-col gap-5">
        <Panel title="Profile">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint-soft text-lg font-bold text-mint-deep">{initials(name)}</span>
            <span className="flex flex-col">
              <b className="text-lg">{name}</b>
              <span className="text-ink-soft">{email}</span>
            </span>
          </div>
        </Panel>
        <Panel title="Demo data">
          <p className="mb-4 leading-relaxed text-ink-soft">Put every balance, payment and invoice back to how they started. Handy before showing Kova to someone else.</p>
          <Button variant="outline" onClick={() => setConfirm(true)}>
            Reset demo
          </Button>
          <p role="status" className="mt-3 text-sm font-medium text-mint-deep empty:hidden">
            {notice}
          </p>
        </Panel>
        <Panel title="Session">
          <p className="mb-4 text-ink-soft">Log out of Kova on this device.</p>
          <Button variant="dark" onClick={logout}>
            Log out
          </Button>
        </Panel>
      </div>
      <Dialog open={confirm} onClose={() => setConfirm(false)} title="Reset the demo?">
        <p className="mb-6 leading-relaxed text-ink-soft">Your balances, payments and conversions go back to the starting sample data. This can’t be undone.</p>
        <div className="flex gap-3">
          <Button
            onClick={() => {
              reset();
              setConfirm(false);
              setNotice("Done. Everything is back to the start.");
            }}
            className="flex-1"
          >
            Yes, reset it
          </Button>
          <Button variant="outline" onClick={() => setConfirm(false)}>
            Cancel
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
