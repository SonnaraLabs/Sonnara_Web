import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { asset } from "@/lib/asset";
import { services } from "@/lib/content";
import { abs, pageMeta, site } from "@/lib/seo";
import "./globals.css";

// Fonts are bundled with the site, so builds and visitors never depend on an outside font service.
// Outfit: clean geometric face used across the site.
const outfit = localFont({ src: "./fonts/outfit.woff2", weight: "100 900", variable: "--font-outfit", display: "swap" });

// Manrope: the wordmark only.
const manrope = localFont({ src: "./fonts/manrope.woff2", weight: "200 800", variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMeta({
    title: "Sonnara Labs | Microfinance, CRM & Business Software in Kenya",
    description:
      "Sonnara Labs builds microfinance, CRM, hospital, hotel and payment systems and AI workflows for organizations in Kenya, East and Central Africa.",
    path: "/",
  }),
  applicationName: site.name,
  icons: { icon: asset("/icon.png"), apple: asset("/icon.png") },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8f1f7" },
    { media: "(prefers-color-scheme: dark)", color: "#06090e" },
  ],
};

// Runs before paint so the saved theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('sl-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": abs("/#organization"),
      name: site.name,
      url: abs("/"),
      logo: abs("/icon.png"),
      image: abs("/images/social.jpg"),
      slogan: site.tagline,
      email: site.email,
      contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email, areaServed: ["Kenya", "East Africa", "Central Africa"], availableLanguage: "en" },
      description: "Software studio building microfinance, CRM, hospital, hotel and payment systems, and AI workflows.",
      areaServed: ["Kenya", "East Africa", "Central Africa"],
      knowsAbout: services.map((s) => s.title),
      sameAs: ["https://github.com/SonnaraLabs"],
    },
    { "@type": "WebSite", "@id": abs("/#website"), name: site.name, url: abs("/"), inLanguage: "en", publisher: { "@id": abs("/#organization") } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={jsonLd} />
        {/* Content fades in with JavaScript; show it plainly when scripts are off. */}
        <noscript>
          <style>{`.reveal,.reveal-img,.words .w>span{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="bg-page font-sans text-ink antialiased">
        <a href="#main" className="fixed -top-20 left-4 z-[100] rounded-xl bg-accent px-4 py-2 text-white focus:top-4">
          Skip to content
        </a>

        {/* soft gradient backdrop */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <i className="blob -left-40 -top-40 size-[640px] bg-accent/35 dark:bg-accent/20" />
          <i className="blob -right-32 top-1/3 size-[560px] bg-sky-200/70 dark:bg-blue-600/20" />
          <i className="blob -bottom-48 left-1/3 size-[520px] bg-cyan-100/80 dark:bg-cyan-500/10" />
        </div>

        <SmoothScroll />
        <Reveal />

        <div className="mx-auto max-w-[1480px] p-3 sm:p-5">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
