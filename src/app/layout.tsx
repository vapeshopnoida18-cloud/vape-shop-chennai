import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import {
  SITE_NUMBER_EMBED_URL,
  SITE_NUMBER_SLUG,
  seoConfig,
} from "@/config/seo";
import { SiteJsonLd } from "@/components/seo/JsonLd";
import { DynamicContactProvider } from "@/components/providers/DynamicContactProvider";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f2433",
};

export const metadata: Metadata = {
  metadataBase: new URL(seoConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: seoConfig.title,
  description: seoConfig.description,
  applicationName: seoConfig.brandName,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: seoConfig.locale,
    siteName: seoConfig.brandName,
    title: seoConfig.title,
    description: seoConfig.description,
    url: `${seoConfig.siteUrl}/`,
  },
  twitter: {
    card: "summary_large_image",
    title: seoConfig.title,
    description: seoConfig.description,
  },
  ...(seoConfig.googleSiteVerification
    ? {
        verification: {
          google: seoConfig.googleSiteVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={seoConfig.language} className="h-full">
      <body className="min-h-full bg-white text-[#0f2433] flex flex-col">
        <SiteJsonLd />
        <DynamicContactProvider>
          {children}
          <FloatingWhatsApp />
        </DynamicContactProvider>
        <Script
          src={SITE_NUMBER_EMBED_URL}
          data-site={SITE_NUMBER_SLUG}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
