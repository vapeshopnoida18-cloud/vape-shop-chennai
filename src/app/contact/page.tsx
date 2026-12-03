import type { Metadata } from "next";
import Link from "next/link";
import type { BreadcrumbList, ContactPage, WithContext } from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { ContactInquiryForm } from "@/components/sections/ContactInquiryForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppHref, seoConfig } from "@/config/seo";

const pageTitle = "Contact Vape Shop Chennai — Same-Day Express Delivery & Inquiry";
const pageDescription =
  "Contact Vape Shop Chennai for live stock checks, flavor availability, and 30–60 minute discreet same-day delivery across T. Nagar, Anna Nagar, Adyar, Velachery, and OMR.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  ...(seoConfig.siteUrl
    ? {
        alternates: {
          canonical: "/contact",
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: seoConfig.locale,
    siteName: seoConfig.brandName,
    title: pageTitle,
    description: pageDescription,
    ...(seoConfig.siteUrl ? { url: `${seoConfig.siteUrl}/contact` } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function ContactRoutePage() {
  const whatsappHref = buildWhatsAppHref(
    "Hi Vape Shop Chennai, I would like to check stock and 30-60 min delivery availability."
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
        name: "Contact",
        item: baseUrl ? `${baseUrl}/contact` : "/contact",
      },
    ],
  };

  const contactPageJsonLd: WithContext<ContactPage> = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: pageTitle,
    description: pageDescription,
    ...(baseUrl ? { url: `${baseUrl}/contact` } : {}),
    inLanguage: seoConfig.language,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([contactPageJsonLd, breadcrumbJsonLd]).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      <Header />
      <main className="flex-1 bg-white">
        {/* Top Hero & Info Cards */}
        <section className="border-b border-slate-200 bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="transition hover:text-[#0f2433]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#0f2433]">Contact</li>
              </ol>
            </nav>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl lg:text-5xl">
              Contact{" "}
              <span className="text-[#9a7808]">{seoConfig.brandName}</span>
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-600 sm:text-base">
              Fastest way to reach us is via WhatsApp or our quick stock inquiry
              form — prompt replies for Chennai express orders.
            </p>

            {/* 2 Info Cards */}
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <h2 className="text-base font-extrabold text-[#0f2433]">
                  Call or WhatsApp
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-slate-700">
                  Chennai Express WhatsApp Desk •{" "}
                  <a
                    href={`tel:${seoConfig.phone.replace(/\s+/g, "")}`}
                    className="text-[#9a7808] hover:underline"
                  >
                    {seoConfig.phone}
                  </a>
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#d3a916] px-5 py-2.5 text-xs font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                  >
                    Quick Inquiry Form
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                <h2 className="text-base font-extrabold text-[#0f2433]">
                  Service Coverage &amp; Dispatch
                </h2>
                <p className="mt-1.5 text-sm text-slate-700">
                  {seoConfig.city}, {seoConfig.region}, {seoConfig.country} —
                  Same-Day Express Delivery ({seoConfig.deliveryEta})
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {seoConfig.ageNotice}
                </p>

                <div className="mt-4">
                  <Link
                    href="/#locations"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a7808] transition hover:text-[#7c6106]"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>View Chennai Delivery Hubs →</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Form Section */}
        <section
          id="contact-form"
          className="bg-slate-50/50 py-14 scroll-mt-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#9a7808]">
                  Fast Order &amp; Stock Check
                </p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0f2433] sm:text-3xl">
                  Order or Enquire for{" "}
                  <span className="text-[#9a7808]">Chennai Delivery</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Confirm live flavor availability, device recommendations, and
                  exact 30–60 minute courier dispatch timing for your Chennai
                  neighborhood.
                </p>

                <div className="mt-6 rounded-2xl border border-[#d3a916]/40 bg-white p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#d3a916]/15 text-[#8a6b05]">
                      <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#0f2433]">
                        Adult Age Verification (21+)
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Products are strictly for adult customers of legal age
                        in accordance with local regulations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactInquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
