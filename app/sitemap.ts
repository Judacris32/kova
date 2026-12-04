import type { MetadataRoute } from "next";

const url = process.env.NEXT_PUBLIC_SITE_URL || "https://kova-demo.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/login", "/signup"].map((path) => ({ url: `${url}${path}`, lastModified: new Date() }));
}
