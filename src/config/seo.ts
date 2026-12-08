const PLACEHOLDER_HOSTS = new Set([
  "example.com",
  "www.example.com",
  "localhost",
  "127.0.0.1",
]);

const DEFAULT_PRODUCTION_SITE_URL = "https://www.vapeshoppchennai.com";

function normalizeSiteUrl(rawUrl: string | undefined): string {
  if (!rawUrl) return DEFAULT_PRODUCTION_SITE_URL;
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (!trimmed) return DEFAULT_PRODUCTION_SITE_URL;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return DEFAULT_PRODUCTION_SITE_URL;
    if (PLACEHOLDER_HOSTS.has(parsed.hostname.toLowerCase())) {
      return DEFAULT_PRODUCTION_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_PRODUCTION_SITE_URL;
  }
}

export const configuredSiteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL
);

export const seoConfig = {
  brandName: "Vape Shop Chennai",
  shortBrand: "VAPE SHOP",
  cityLabel: "CHENNAI",
  city: "Chennai",
  region: "Tamil Nadu",
  country: "India",
  countryCode: "IN",
  locale: "en_IN",
  language: "en-IN",
  siteUrl: configuredSiteUrl,
  hasProductionDomain: Boolean(configuredSiteUrl),
  title: "Vape Shop Chennai — 100% Authentic Store & 30-Min Delivery",
  description:
    "Vape Shop Chennai — #1 trusted store for 100% authentic disposable vapes, pod kits, coils & nic salts with discreet 30–60 min same-day delivery across Chennai.",
  primaryKeyword: "Vape Shop Chennai",
  secondaryKeywords: [
    "vape shop chennai",
    "vape shop in chennai",
    "buy vape online chennai",
    "disposable vapes chennai",
    "pod systems chennai",
    "same-day vape delivery chennai",
    "authentic Elf Bar chennai",
    "Uwell Caliburn chennai",
    "vape store near me chennai",
  ],
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "919829593886",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || "+91 98295 93886",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "",
  hoursLabel: "Same-day dispatch across Chennai",
  deliveryEta: "30–60 mins",
  ageNotice: "Strictly for adults aged 21+ only.",
  serviceAreas: [
    { slug: "t-nagar", name: "T. Nagar", eta: "25–35m", zone: "Central Chennai" },
    { slug: "anna-nagar", name: "Anna Nagar", eta: "30–40m", zone: "North-West Chennai" },
    { slug: "adyar", name: "Adyar", eta: "25–35m", zone: "South Chennai" },
    { slug: "velachery", name: "Velachery", eta: "30–45m", zone: "South Chennai" },
    { slug: "omr-thoraipakkam", name: "OMR (Thoraipakkam)", eta: "35–50m", zone: "IT Corridor" },
    { slug: "nungambakkam", name: "Nungambakkam", eta: "20–30m", zone: "Central Chennai" },
    { slug: "alwarpet", name: "Alwarpet", eta: "25–35m", zone: "Central Chennai" },
    { slug: "besant-nagar", name: "Besant Nagar", eta: "30–40m", zone: "South Chennai" },
    { slug: "mylapore", name: "Mylapore", eta: "25–35m", zone: "Central Chennai" },
    { slug: "guindy", name: "Guindy", eta: "30–40m", zone: "South-West Chennai" },
    { slug: "porur", name: "Porur", eta: "35–50m", zone: "West Chennai" },
    { slug: "ecr-neelankarai", name: "ECR (Neelankarai)", eta: "40–60m", zone: "Coastal Corridor" },
    { slug: "kilpauk", name: "Kilpauk", eta: "25–40m", zone: "Central-North" },
    { slug: "kodambakkam", name: "Kodambakkam", eta: "25–35m", zone: "Central-West" },
    { slug: "sholinganallur", name: "Sholinganallur", eta: "40–55m", zone: "OMR South" },
    { slug: "thiruvanmiyur", name: "Thiruvanmiyur", eta: "30–45m", zone: "South Chennai" },
  ],
  topBrands: [
    "Elf Bar Disposable Vapes (BC5000, AF5000)",
    "Lost Mary Turbo Vapes (MT35000, BM6000)",
    "Uwell Caliburn Pod Kits (G3 Pro, G4, KOKO)",
    "Vaporesso Pod Systems (XROS 4, Armour G, GTX)",
    "Geekvape Aegis Series (B60 Boost 2 60W)",
    "Nasty Bolt 50K Dual Switch Series",
    "VOOPOO Argus & VMATE Kits",
    "iGET 10000 Puffs Disposable Pods",
    "Pod Salt UK Nicotine Salts (30ml)",
  ],
  footerCategories: [
    "High-Puff Disposable Vapes (5K to 50K)",
    "Refillable Pod Mod Kits & Systems",
    "Nicotine Salt E-Liquids (20mg, 50mg)",
    "Freebase Sub-Ohm E-Liquids",
    "Original Mesh Replacement Coils",
    "Leak-Proof Refillable Pod Cartridges",
    "Starter Vape Kits for Adults",
    "Dual Flavor & Boost Mode Devices",
  ],
  trendingSearches: [
    "Buy Vapes Online Chennai",
    "Vape Shop Near Me Chennai",
    "Disposable Vapes T. Nagar",
    "Same Day Vape Delivery Anna Nagar",
    "Elf Bar BC5000 Chennai",
    "Uwell Caliburn Pod Kit Chennai",
    "Lost Mary 35000 Puffs Chennai",
    "Vaporesso XROS Chennai",
    "Geekvape Aegis B60 Chennai",
    "Authentic E-Liquids OMR",
    "Discreet Vape Delivery Adyar",
    "Vape Store Velachery Express",
    "Nasty Bolt 50K Chennai",
    "100% Genuine QR Verified Vapes",
  ],
} as const;

export const SITE_NUMBER_API_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-chennai";
export const SITE_NUMBER_EMBED_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/embed.js";
export const SITE_NUMBER_SLUG = "vape-shop-chennai";

export function normalizeWhatsAppDigits(raw: string): string {
  let digits = raw.replace(/[^\d]/g, "");
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
  return digits;
}

export function normalizeTelHref(raw: string): string {
  const cleaned = raw.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function buildWhatsAppHref(
  message: string,
  whatsappNumberOverride?: string
): string {
  const digits = normalizeWhatsAppDigits(
    whatsappNumberOverride || seoConfig.whatsappNumber
  );
  if (digits) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function buildProductOrderWhatsAppHref(params: {
  name: string;
  price: string;
  slug: string;
  variant?: string;
  origin?: string;
  whatsappNumber?: string;
}): string {
  const baseOrigin =
    seoConfig.siteUrl ||
    params.origin ||
    "";
  const productUrl = baseOrigin
    ? `${baseUrlSafe(baseOrigin)}/products/${params.slug}`
    : `/products/${params.slug}`;

  const lines = [
    `Hi ${seoConfig.brandName}, I want to order:`,
    `Product: ${params.name}`,
    ...(params.variant ? [`Option: ${params.variant}`] : []),
    `Price: ${params.price}`,
    `Product Link: ${productUrl}`,
  ];

  return buildWhatsAppHref(lines.join("\n"), params.whatsappNumber);
}

function baseUrlSafe(origin: string): string {
  return origin.replace(/\/+$/, "");
}
