import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { brand } from "@/config/brand";
import { allowIndexing, site } from "@/config/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const defaultTitle = `${site.name} | ${brand.location.city} Plumber${brand.isDemo ? " (Demo)" : ""}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  robots: { index: allowIndexing, follow: allowIndexing },
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    url: site.url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: brand.colors.navy,
};

/** Brand colors become CSS variables, which Tailwind's theme colors read from. */
const themeVars = {
  "--color-navy": brand.colors.navy,
  "--color-blue": brand.colors.blue,
  "--color-orange": brand.colors.orange,
  "--color-mist": brand.colors.mist,
  "--color-muted": brand.colors.muted,
} as CSSProperties;

const structuredData = {
  "@context": "https://schema.org",
  "@type": brand.schemaType,
  name: site.name,
  description: brand.isDemo
    ? `${site.description} Demo information only.`
    : site.description,
  url: site.url,
  telephone: brand.phone.e164,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: brand.address.street,
    addressLocality: brand.address.city,
    addressRegion: brand.address.region,
    postalCode: brand.address.postalCode,
    addressCountry: brand.address.country,
  },
  areaServed: `${brand.location.city}, ${brand.location.regionName}`,
  ...(brand.social.length > 0 ? { sameAs: brand.social } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable}`}
      style={themeVars}
    >
      <body className="pb-16 lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-orange focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
