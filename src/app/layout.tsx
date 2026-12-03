import type { Metadata, Viewport } from "next";
import "./globals.css";
import { seoConfig } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f2433",
};

export const metadata: Metadata = {
  ...(seoConfig.siteUrl
    ? {
        metadataBase: new URL(seoConfig.siteUrl),
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  title: seoConfig.title,
  description: seoConfig.description,
  applicationName: seoConfig.brandName,
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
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
    ...(seoConfig.siteUrl ? { url: `${seoConfig.siteUrl}/` } : {}),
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
        <JsonLd />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
