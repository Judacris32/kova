import type { Metadata } from "next";
import { SendForm } from "@/components/dashboard/SendForm";

export const metadata: Metadata = { title: "Send money" };

export default function SendPage() {
  return <SendForm />;
}
