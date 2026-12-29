import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SmoothScroll from "@/components/SmoothScroll";
import { asset } from "@/lib/asset";
import "./globals.css";

// Fonts are bundled with the site, so builds and visitors never depend on an outside font service.
// Outfit: clean geometric face used across the site.
const outfit = localFont({ src: "./fonts/outfit.woff2", weight: "100 900", variable: "--font-outfit", display: "swap" });

// Manrope: the wordmark only.
const manrope = localFont({ src: "./fonts/manrope.woff2", weight: "200 800", variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://sonnaralabs.com"),
  title: {
    default: "Sonnara Labs | Software, finely crafted",
    template: "%s | Sonnara Labs",
  },
  description:
    "Sonnara Labs builds microfinance, CRM, hospital, hotel and payment systems for organizations across East and Central Africa.",
  icons: { icon: asset("/icon.png"), apple: asset("/icon.png") },
  openGraph: {
    title: "Sonnara Labs: Software, finely crafted",
    description: "Microfinance, CRM, hospital, hotel and payment systems, made with care.",
    type: "website",
    images: [asset("/images/social.png")],
  },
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
  "@type": "ProfessionalService",
  name: "Sonnara Labs",
  slogan: "Software, finely crafted",
  description:
    "Software studio building microfinance, CRM, hospital, hotel and payment systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="bg-page font-sans text-ink antialiased">
        <a href="#main" className="fixed -top-20 left-4 z-[100] rounded-xl bg-accent px-4 py-2 text-white focus:top-4">
          Skip to content
        </a>

        {/* soft gradient backdrop */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <i className="blob -left-40 -top-40 size-[640px] bg-accent/35 dark:bg-accent/20" />
          <i className="blob -right-32 top-1/3 size-[560px] bg-sky-200/70 [animation-delay:-8s] dark:bg-blue-600/20" />
          <i className="blob -bottom-48 left-1/3 size-[520px] bg-cyan-100/80 [animation-delay:-14s] dark:bg-cyan-500/10" />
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
