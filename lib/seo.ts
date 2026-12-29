import type { Metadata } from "next";

export const site = {
  name: "Sonnara Labs",
  url: process.env.SITE_URL ?? "https://sonnaralabs.com",
  tagline: "Software, finely crafted",
  email: "hello@sonnaralabs.com",
};

export const abs = (path: string) => new URL(path, site.url).toString();

/** Title, description, canonical link and share card for one page. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const image = { url: "/images/social.jpg", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}

export const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
