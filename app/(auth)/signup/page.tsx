import type { Metadata } from "next";
import { AuthShell } from "@/components/auth/AuthShell";
import { SignupForm } from "@/components/auth/SignupForm";

export const metadata: Metadata = { title: "Open an account" };

export default function SignupPage() {
  return (
    <AuthShell title="Open your Kova account" intro="Takes about a minute. You’ll start with sample balances to explore.">
      <SignupForm />
    </AuthShell>
  );
}
