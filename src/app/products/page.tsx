import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type {
  BreadcrumbList,
  CollectionPage,
  ItemList,
  WithContext,
} from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildProductOrderWhatsAppHref, seoConfig } from "@/config/seo";
import {
  CATALOG_ITEMS,
  COLLECTION_PAGES,
  formatInr,
  getCollectionSlugByCategory,
} from "@/data/catalog";

const pageTitle = `All Vapes, Pod Kits & E-Liquids in Chennai (52 Products) | ${seoConfig.brandName}`;
const pageDescription =
  "Browse all 52 100% authentic disposable vapes, Uwell Caliburn & Vaporesso pod kits, starter kits, coils, and imported nicotine salts available for 30–60 min delivery in Chennai.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    type: "website",
    locale: seoConfig.locale,
    siteName: seoConfig.brandName,
    title: pageTitle,
    description: pageDescription,
    url: `${seoConfig.siteUrl}/products`,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function ProductsIndexPage() {
  const baseUrl = seoConfig.siteUrl;

  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "All Products",
        item: `${baseUrl}/products`,
      },
    ],
  };

  const itemListJsonLd: WithContext<ItemList> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vape Shop Chennai Full Product Catalog",
    numberOfItems: CATALOG_ITEMS.length,
    itemListElement: CATALOG_ITEMS.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: `${baseUrl}/products/${item.slug}`,
    })),
  };

  const collectionJsonLd: WithContext<CollectionPage> = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pageTitle,
    description: pageDescription,
    url: `${baseUrl}/products`,
    inLanguage: seoConfig.language,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            collectionJsonLd,
            itemListJsonLd,
            breadcrumbJsonLd,
          ]).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#0f2433]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#9a7808]">All Products</li>
            </ol>
          </nav>

          <div className="mt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-bold text-[#7c6106]">
              ✓ {CATALOG_ITEMS.length} QR-Verified Authentic Products in Chennai
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl lg:text-5xl">
              {seoConfig.brandName} —{" "}
              <span className="text-[#9a7808]">Complete Catalog</span>
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Every device, pod kit, replacement cartridge, and imported nicotine
              salt in our Chennai inventory ships factory-sealed with official
              hologram verification and 30–60 minute discreet local delivery.
            </p>
          </div>

          {/* Category Collection Links */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {COLLECTION_PAGES.map((col) => {
              const count = CATALOG_ITEMS.filter(
                (i) => i.category === col.category
              ).length;
              return (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916] hover:bg-[#d3a916]/10"
                >
                  <span>{col.category}</span>
                  <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-extrabold text-[#9a7808]">
                    {count}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Full Product Grid */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATALOG_ITEMS.map((item, idx) => {
              const saveAmount = Math.max(0, item.mrp - item.price);
              const discountPct =
                item.mrp > 0 ? Math.round((saveAmount / item.mrp) * 100) : 0;
              const orderHref = buildProductOrderWhatsAppHref({
                name: item.name,
                price: formatInr(item.price),
                slug: item.slug,
              });

              return (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-[#d3a916] hover:shadow-md"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block aspect-square w-full overflow-hidden rounded-xl bg-slate-50"
                  >
                    {discountPct > 0 && (
                      <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-[#0f2433] px-2.5 py-1 text-[10px] font-extrabold text-[#d3a916]">
                        {discountPct}% OFF
                      </span>
                    )}
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      priority={idx < 4}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  </Link>

                  <div className="mt-3.5 flex flex-1 flex-col">
                    <Link
                      href={`/collections/${getCollectionSlugByCategory(item.category)}`}
                      className="text-[10px] font-extrabold uppercase tracking-wider text-[#9a7808] hover:underline"
                    >
                      {item.brand} • {item.category}
                    </Link>

                    <Link
                      href={`/products/${item.slug}`}
                      className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-[#0f2433] transition hover:text-[#9a7808]"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-[#0f2433]">
                          {formatInr(item.price)}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400 line-through">
                          {formatInr(item.mrp)}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-700">
                        ✓ In Stock
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5">
                      <Link
                        href={`/products/${item.slug}`}
                        className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                      >
                        Details
                      </Link>
                      <a
                        href={orderHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#d3a916] px-3 py-2 text-xs font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        <span>Order</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
