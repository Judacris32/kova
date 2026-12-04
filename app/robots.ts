import type { MetadataRoute } from "next";

const url = process.env.NEXT_PUBLIC_SITE_URL || "https://kova-demo.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/api"] }, sitemap: `${url}/sitemap.xml` };
}
