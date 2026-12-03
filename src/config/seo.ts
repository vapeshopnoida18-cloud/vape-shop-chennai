const PLACEHOLDER_HOSTS = new Set([
  "example.com",
  "www.example.com",
  "localhost",
  "127.0.0.1",
]);

function normalizeSiteUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return null;
    if (PLACEHOLDER_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    return parsed.origin;
  } catch {
    return null;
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
  title: "Vape Shop Chennai — 100% Authentic Store & 30-Min Express Delivery",
  description:
    "Verified vape shop in Chennai for 100% authentic disposable vapes, refillable pod kits, coils, and imported nicotine salts with 30-60 minute discreet same-day delivery.",
  primaryKeyword: "Vape Shop Chennai",
  secondaryKeywords: [
    "vape shop in Chennai",
    "disposable vapes Chennai",
    "pod systems Chennai",
    "same-day vape delivery Chennai",
    "authentic Elf Bar Chennai",
    "Uwell Caliburn Chennai",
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
    { name: "T. Nagar", eta: "25–35m", zone: "Central Chennai" },
    { name: "Anna Nagar", eta: "30–40m", zone: "North-West Chennai" },
    { name: "Adyar", eta: "25–35m", zone: "South Chennai" },
    { name: "Velachery", eta: "30–45m", zone: "South Chennai" },
    { name: "OMR (Thoraipakkam)", eta: "35–50m", zone: "IT Corridor" },
    { name: "Nungambakkam", eta: "20–30m", zone: "Central Chennai" },
    { name: "Alwarpet", eta: "25–35m", zone: "Central Chennai" },
    { name: "Besant Nagar", eta: "30–40m", zone: "South Chennai" },
    { name: "Mylapore", eta: "25–35m", zone: "Central Chennai" },
    { name: "Guindy", eta: "30–40m", zone: "South-West Chennai" },
    { name: "Porur", eta: "35–50m", zone: "West Chennai" },
    { name: "ECR (Neelankarai)", eta: "40–60m", zone: "Coastal Corridor" },
    { name: "Kilpauk", eta: "25–40m", zone: "Central-North" },
    { name: "Kodambakkam", eta: "25–35m", zone: "Central-West" },
    { name: "Sholinganallur", eta: "40–55m", zone: "OMR South" },
    { name: "Thiruvanmiyur", eta: "30–45m", zone: "South Chennai" },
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

export function buildWhatsAppHref(message: string): string {
  let digits = seoConfig.whatsappNumber.replace(/[^\d]/g, "");
  if (digits.length === 10) {
    digits = `91${digits}`;
  }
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
}): string {
  const baseOrigin =
    seoConfig.siteUrl ||
    params.origin ||
    "";
  const productUrl = baseOrigin
    ? `${baseOrigin}/products/${params.slug}`
    : `/products/${params.slug}`;

  const lines = [
    `Hi ${seoConfig.brandName}, I want to order:`,
    `Product: ${params.name}`,
    ...(params.variant ? [`Option: ${params.variant}`] : []),
    `Price: ${params.price}`,
    `Product Link: ${productUrl}`,
  ];

  return buildWhatsAppHref(lines.join("\n"));
}
