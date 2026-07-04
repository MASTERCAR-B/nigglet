import type { Metadata, Viewport } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { CookieConsent } from "@/components/effects/CookieConsent";
import { site } from "@/data/site";
import "./globals.css";
import "./styles/hero-v2.css";
import "./styles/search-phone.css";
import "./styles/craft-band.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Digitalt hantverk för svenska företag`, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "sv_SE", siteName: site.name, title: site.name, description: site.description },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  verification: { google: process.env.NEXT_PUBLIC_SEARCH_CONSOLE_VERIFICATION },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6efdd" },
    { media: "(prefers-color-scheme: dark)", color: "#151412" },
  ],
};

const themeScript = `
(function(){
  try {
    var saved=localStorage.getItem('butter-theme');
    var theme=saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    document.documentElement.dataset.theme=theme;
    document.documentElement.style.colorScheme=theme;
  } catch(e) {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    areaServed: "SE",
    description: site.description,
  };

  return (
    <html lang="sv" suppressHydrationWarning className={`${sans.variable} ${serif.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#main">Hoppa till innehåll</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieConsent />
        <CustomCursor />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
