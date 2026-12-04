import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400";
import "@fontsource/inter/500";
import "@fontsource/inter/600";
import "@fontsource/sora/600";
import "@fontsource/sora/700";
import "@fontsource/caveat/600";
import "./globals.css";

const url = process.env.NEXT_PUBLIC_SITE_URL || "https://kova-demo.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: "Kova · Get paid from anywhere", template: "%s · Kova" },
  description:
    "Hold US dollars, pounds, euros and Canadian dollars in one account. Send invoices, convert at the rate you see, and withdraw when you are ready.",
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Kova · Get paid from anywhere",
    description: "Global accounts for freelancers, agencies and remote teams. A concept product by JayDev Studio.",
    images: ["/images/hero-cafe.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0B0F1F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
