import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <AuthShell title="Welcome back" intro="Log in to see your balances and payments.">
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
