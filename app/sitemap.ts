import type { MetadataRoute } from "next";
import { nav } from "@/lib/nav";
import { services } from "@/lib/content";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map((n) => n.href), ...services.map((s) => `/expertise/${s.id}/`), "/contact/"].map((path) => ({ url: abs(path) }));
}
