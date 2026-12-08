import Image from "next/image";
import Link from "next/link";
import { buildWhatsAppHref } from "@/config/seo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Brands", href: "/#brands" },
  { label: "Locations", href: "/locations" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const whatsappHref = buildWhatsAppHref(
    "Hi Vape Shop Chennai, I would like to check product availability and 30-60 min delivery."
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0f2433] text-white shadow-sm">
      {/* Top Announcement Bar */}
      <div className="border-b border-white/10 bg-[#0b1b27] px-4 py-1.5 text-center text-xs font-medium text-slate-200">
        <span className="inline-flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full bg-[#d3a916]"
            aria-hidden="true"
          />
          <span>
            Same Day Express Delivery in Chennai{" "}
            <span className="text-slate-400">(Within 30–60 Mins)</span>{" "}
            <span className="mx-1 text-[#d3a916]" aria-hidden="true">
              •
            </span>{" "}
            100% Original Authentic
          </span>
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/#top"
          className="inline-flex items-center rounded-xl bg-white px-2.5 py-1 shadow-sm transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d3a916]"
        >
          <Image
            src="/logo.png"
            alt="Vape Shop Chennai"
            width={180}
            height={48}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-200 transition hover:text-[#d3a916] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d3a916] rounded px-1 py-0.5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/locations"
            className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:border-[#d3a916]/60 lg:inline-flex"
          >
            <svg
              className="h-3.5 w-3.5 text-[#d3a916]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>
              Delivering to <strong className="text-white">Chennai</strong>
            </span>
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#d3a916] px-4 py-2 text-xs font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712] sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center gap-4 overflow-x-auto border-t border-white/10 bg-[#0b1b27] px-4 py-2 text-xs font-medium text-slate-200 md:hidden"
      >
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 whitespace-nowrap transition hover:text-[#d3a916]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
