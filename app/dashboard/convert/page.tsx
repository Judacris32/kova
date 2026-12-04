import type { Metadata } from "next";
import { ConvertForm } from "@/components/dashboard/ConvertForm";

export const metadata: Metadata = { title: "Convert" };

export default function ConvertPage() {
  return <ConvertForm />;
}
