import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BreadcrumbList, WebPage, WithContext } from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { LocationProductsStrip } from "@/components/sections/LocationProductsStrip";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppHref, seoConfig } from "@/config/seo";
import {
  CHENNAI_HUBS,
  CHENNAI_LOCALITIES,
  getLocationBySlug,
} from "@/data/locations";

export function generateStaticParams() {
  const slugs = new Set<string>([
    ...CHENNAI_LOCALITIES.map((l) => l.slug),
    ...CHENNAI_HUBS.map((h) => h.slug),
  ]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    return { title: "Location Not Found" };
  }

  const title = `Vape Shop in ${location.name}, Chennai — ${location.eta} Express Delivery`;
  const description = `Order 100% authentic Elf Bar, Lost Mary, iGET, Uwell Caliburn & Vaporesso in ${location.name}, Chennai (${location.pincodes.join(", ")}). Discreet ${location.eta} doorstep delivery.`;

  return {
    title,
    description,
    ...(seoConfig.siteUrl
      ? {
          alternates: {
            canonical: `/locations/${location.slug}`,
          },
        }
      : {}),
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      siteName: seoConfig.brandName,
      title,
      description,
      ...(seoConfig.siteUrl
        ? { url: `${seoConfig.siteUrl}/locations/${location.slug}` }
        : {}),
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    notFound();
  }

  const nearbyLocations = CHENNAI_LOCALITIES.filter(
    (l) => l.slug !== location.slug
  ).slice(0, 10);

  const waHref = buildWhatsAppHref(
    `Hi ${seoConfig.brandName}, I want to order for express delivery in ${location.name}, Chennai.`
  );

  const baseUrl = seoConfig.siteUrl;
  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl ? `${baseUrl}/` : "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Chennai Locations",
        item: baseUrl ? `${baseUrl}/locations` : "/locations",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: baseUrl
          ? `${baseUrl}/locations/${location.slug}`
          : `/locations/${location.slug}`,
      },
    ],
  };

  const webPageJsonLd: WithContext<WebPage> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Vape Shop in ${location.name}, Chennai`,
    description: location.description,
    ...(baseUrl ? { url: `${baseUrl}/locations/${location.slug}` } : {}),
    inLanguage: seoConfig.language,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([webPageJsonLd, breadcrumbJsonLd]).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      <Header />
      <main className="flex-1 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#0f2433]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/locations" className="hover:text-[#0f2433]">
                  Chennai Locations
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#9a7808]">{location.name}</li>
            </ol>
          </nav>

          {/* Hero Box */}
          <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-bold text-[#7c6106]">
                  📍 {location.zone} • {location.eta} Delivery
                </span>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl lg:text-5xl">
                  Vape Shop in{" "}
                  <span className="text-[#9a7808]">{location.name}</span>,
                  Chennai
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {location.description} Order 100% genuine QR-verified
                  disposables, refillable pod kits, coils, and imported nicotine
                  salts with plain tamper-evident doorstep delivery in{" "}
                  <strong className="text-[#0f2433]">{location.name}</strong>.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d3a916] px-6 py-3 text-sm font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Order for {location.name} on WhatsApp</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                  >
                    <span>Quick Stock Inquiry</span>
                  </Link>
                </div>
              </div>

              {/* Right Hub Details Card */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-4">
                <h2 className="text-sm font-extrabold text-[#0f2433]">
                  Dispatch Hub Summary
                </h2>
                <dl className="mt-4 space-y-3 text-xs">
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Dispatch Corridor
                    </dt>
                    <dd className="mt-0.5 font-bold text-[#0f2433]">
                      {location.corridor}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Estimated Delivery
                    </dt>
                    <dd className="mt-0.5 font-bold text-[#9a7808]">
                      {location.eta}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Pincodes Covered
                    </dt>
                    <dd className="mt-1 flex flex-wrap gap-1.5">
                      {location.pincodes.map((pin) => (
                        <span
                          key={pin}
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-[#0f2433]"
                        >
                          {pin}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Key Landmarks
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-slate-700">
                      {location.landmarks}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Nearby Chennai Locations */}
          <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-extrabold text-[#0f2433]">
                Other Chennai Express Delivery Hubs
              </h2>
              <Link
                href="/locations"
                className="text-xs font-extrabold text-[#9a7808] hover:text-[#7c6106]"
              >
                All Chennai Locations →
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {nearbyLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0f2433] transition hover:border-[#d3a916]"
                >
                  <span>{loc.name}</span>
                  <span className="text-[11px] text-slate-500">
                    ({loc.eta})
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom Products Showcase */}
          <LocationProductsStrip areaName={location.name} />
        </div>
      </main>
      <Footer />
    </>
  );
}
