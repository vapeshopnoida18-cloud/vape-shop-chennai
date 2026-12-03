export interface ChennaiHub {
  slug: string;
  name: string;
  eta: string;
  corridor: string;
  zone:
    | "Central Chennai"
    | "South Chennai"
    | "OMR & ECR Corridor"
    | "West & North-West Chennai";
  description: string;
  pincodes: string[];
  keyAreas: string;
}

export interface ChennaiLocality {
  slug: string;
  name: string;
  zone: ChennaiHub["zone"];
  eta: string;
  pincodes: string[];
  landmarks: string;
  hubSlug: string;
}

export const CHENNAI_HUBS: ChennaiHub[] = [
  {
    slug: "t-nagar",
    name: "T. Nagar",
    eta: "25–35 Minutes",
    corridor: "T. Nagar & Pondy Bazaar Express Hub",
    zone: "Central Chennai",
    description:
      "Fastest Central Chennai dispatch route covering Usman Road, Pondy Bazaar, and Panagal Park with QR-verified factory-sealed stock.",
    pincodes: ["600017"],
    keyAreas: "Usman Road, Pondy Bazaar, Panagal Park, North Boag Road",
  },
  {
    slug: "anna-nagar",
    name: "Anna Nagar",
    eta: "30–40 Minutes",
    corridor: "Anna Nagar & 2nd Avenue Dispatch Line",
    zone: "West & North-West Chennai",
    description:
      "Dedicated North-West Chennai rider coverage for Anna Nagar East, West, Tower Park, and Thirumangalam in discreet tamper-evident packaging.",
    pincodes: ["600040", "600102"],
    keyAreas: "2nd Avenue, Tower Park, Anna Nagar Roundtana, Thirumangalam",
  },
  {
    slug: "adyar",
    name: "Adyar",
    eta: "25–35 Minutes",
    corridor: "Adyar & Gandhi Nagar Express Corridor",
    zone: "South Chennai",
    description:
      "Rapid South Chennai same-day delivery covering Adyar, Gandhi Nagar, Indira Nagar, and Kotturpuram with live WhatsApp dispatch updates.",
    pincodes: ["600020", "600085"],
    keyAreas: "Gandhi Nagar, Indira Nagar, LB Road, Sardar Patel Road",
  },
  {
    slug: "nungambakkam",
    name: "Nungambakkam",
    eta: "20–30 Minutes",
    corridor: "Nungambakkam & Khader Nawaz Hub",
    zone: "Central Chennai",
    description:
      "Ultra-fast central dispatch across Nungambakkam High Road, Khader Nawaz Khan Road, and Egmore residential & commercial zones.",
    pincodes: ["600034", "600008"],
    keyAreas: "Khader Nawaz Khan Road, Valluvar Kottam, Sterling Road, Egmore",
  },
  {
    slug: "velachery",
    name: "Velachery",
    eta: "30–45 Minutes",
    corridor: "Velachery & Bypass Road Hub",
    zone: "South Chennai",
    description:
      "Reliable South Chennai express courier coverage for Velachery Main Road, Phoenix Marketcity zone, and Taramani link road.",
    pincodes: ["600042"],
    keyAreas: "Velachery Bypass, Phoenix Marketcity Area, Vijayanagar, Taramani",
  },
  {
    slug: "omr-thoraipakkam",
    name: "OMR (Thoraipakkam)",
    eta: "35–50 Minutes",
    corridor: "OMR IT Corridor Express Line",
    zone: "OMR & ECR Corridor",
    description:
      "Dedicated IT Corridor dispatch covering Perungudi, Thoraipakkam, Karapakkam, and Sholinganallur tech parks & apartments.",
    pincodes: ["600097", "600096", "600119"],
    keyAreas: "Thoraipakkam, Perungudi, Karapakkam, Sholinganallur",
  },
  {
    slug: "alwarpet-mylapore",
    name: "Alwarpet & Mylapore",
    eta: "25–35 Minutes",
    corridor: "TTK Road & Luz Church Road Hub",
    zone: "Central Chennai",
    description:
      "Same-day central delivery across Alwarpet, Mylapore, RA Puram, and Royapettah with plain unbranded outer packaging.",
    pincodes: ["600018", "600004", "600014"],
    keyAreas: "TTK Road, Boat Club, Luz Church Road, RA Puram, Royapettah",
  },
  {
    slug: "besant-nagar-ecr",
    name: "Besant Nagar & ECR",
    eta: "30–45 Minutes",
    corridor: "Coastal & Thiruvanmiyur Express Route",
    zone: "OMR & ECR Corridor",
    description:
      "Coastal Chennai express coverage for Besant Nagar, Elliot's Beach, Thiruvanmiyur, and Neelankarai along ECR.",
    pincodes: ["600090", "600041", "600115"],
    keyAreas: "Besant Nagar, Thiruvanmiyur, Palavakkam, Neelankarai",
  },
  {
    slug: "guindy-porur",
    name: "Guindy & Porur",
    eta: "30–50 Minutes",
    corridor: "South-West & Mount Poonamallee Hub",
    zone: "West & North-West Chennai",
    description:
      "Extended West Chennai rider network reaching Guindy, Ekkatuthangal, Vadapalani, and Porur within 30 to 50 minutes.",
    pincodes: ["600032", "600026", "600116"],
    keyAreas: "Guindy, Ekkatuthangal, Vadapalani, Ashok Nagar, Porur",
  },
];

export const CHENNAI_LOCALITIES: ChennaiLocality[] = [
  // Central Chennai
  { slug: "t-nagar", name: "T. Nagar", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600017"], landmarks: "Usman Road, Pondy Bazaar, Panagal Park", hubSlug: "t-nagar" },
  { slug: "nungambakkam", name: "Nungambakkam", zone: "Central Chennai", eta: "20–30 Minutes", pincodes: ["600034"], landmarks: "Khader Nawaz Khan Road, Sterling Road", hubSlug: "nungambakkam" },
  { slug: "alwarpet", name: "Alwarpet", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600018"], landmarks: "TTK Road, Boat Club Road, Cenotaph Road", hubSlug: "alwarpet-mylapore" },
  { slug: "mylapore", name: "Mylapore", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600004"], landmarks: "Luz Church Road, Santhome, Kapaleeshwarar Tank", hubSlug: "alwarpet-mylapore" },
  { slug: "royapettah", name: "Royapettah", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600014"], landmarks: "Express Avenue Area, Peters Road", hubSlug: "alwarpet-mylapore" },
  { slug: "egmore", name: "Egmore", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600008"], landmarks: "Pantheon Road, Ethiraj Salai", hubSlug: "nungambakkam" },
  { slug: "kilpauk", name: "Kilpauk", zone: "Central Chennai", eta: "25–40 Minutes", pincodes: ["600010"], landmarks: "Poonamallee High Road, New Avadi Road", hubSlug: "nungambakkam" },
  { slug: "kodambakkam", name: "Kodambakkam", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600024"], landmarks: "Arcot Road, Liberty Bridge", hubSlug: "t-nagar" },

  // South Chennai
  { slug: "adyar", name: "Adyar", zone: "South Chennai", eta: "25–35 Minutes", pincodes: ["600020"], landmarks: "Gandhi Nagar, LB Road, Sardar Patel Road", hubSlug: "adyar" },
  { slug: "velachery", name: "Velachery", zone: "South Chennai", eta: "30–45 Minutes", pincodes: ["600042"], landmarks: "Velachery Bypass, Phoenix Marketcity Area", hubSlug: "velachery" },
  { slug: "besant-nagar", name: "Besant Nagar", zone: "South Chennai", eta: "30–40 Minutes", pincodes: ["600090"], landmarks: "Elliot's Beach, 4th Main Road", hubSlug: "besant-nagar-ecr" },
  { slug: "kotturpuram", name: "Kotturpuram", zone: "South Chennai", eta: "25–35 Minutes", pincodes: ["600085"], landmarks: "Anna Centenary Library Area, River View Road", hubSlug: "adyar" },
  { slug: "ra-puram", name: "RA Puram", zone: "South Chennai", eta: "25–35 Minutes", pincodes: ["600028"], landmarks: "Greenways Road, 2nd Main Road", hubSlug: "alwarpet-mylapore" },
  { slug: "madipakkam", name: "Madipakkam", zone: "South Chennai", eta: "35–50 Minutes", pincodes: ["600091"], landmarks: "Bazaar Main Road, Medavakkam Main Road", hubSlug: "velachery" },
  { slug: "chromepet", name: "Chromepet", zone: "South Chennai", eta: "40–55 Minutes", pincodes: ["600044"], landmarks: "GST Road, MIT Flyover", hubSlug: "velachery" },
  { slug: "tambaram", name: "Tambaram", zone: "South Chennai", eta: "45–60 Minutes", pincodes: ["600045"], landmarks: "Tambaram Sanatorium, East Tambaram", hubSlug: "velachery" },

  // OMR & ECR Corridor
  { slug: "omr-thoraipakkam", name: "OMR (Thoraipakkam)", zone: "OMR & ECR Corridor", eta: "35–50 Minutes", pincodes: ["600097"], landmarks: "OMR IT Expressway, Okkiyampet", hubSlug: "omr-thoraipakkam" },
  { slug: "perungudi", name: "Perungudi", zone: "OMR & ECR Corridor", eta: "30–45 Minutes", pincodes: ["600096"], landmarks: "World Trade Center OMR, Kandanchavadi", hubSlug: "omr-thoraipakkam" },
  { slug: "sholinganallur", name: "Sholinganallur", zone: "OMR & ECR Corridor", eta: "40–55 Minutes", pincodes: ["600119"], landmarks: "ELCOT IT Park, Sholinganallur Junction", hubSlug: "omr-thoraipakkam" },
  { slug: "thiruvanmiyur", name: "Thiruvanmiyur", zone: "OMR & ECR Corridor", eta: "30–45 Minutes", pincodes: ["600041"], landmarks: "Tidel Park, East Coast Road Start", hubSlug: "besant-nagar-ecr" },
  { slug: "ecr-neelankarai", name: "ECR (Neelankarai)", zone: "OMR & ECR Corridor", eta: "40–60 Minutes", pincodes: ["600115"], landmarks: "Neelankarai Beach Road, Palavakkam", hubSlug: "besant-nagar-ecr" },
  { slug: "navalur", name: "Navalur", zone: "OMR & ECR Corridor", eta: "45–60 Minutes", pincodes: ["600130"], landmarks: "Marina Mall OMR, Siruseri", hubSlug: "omr-thoraipakkam" },

  // West & North-West Chennai
  { slug: "anna-nagar", name: "Anna Nagar", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600040"], landmarks: "2nd Avenue, Tower Park, Roundtana", hubSlug: "anna-nagar" },
  { slug: "guindy", name: "Guindy", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600032"], landmarks: "Guindy Industrial Estate, Kathipara", hubSlug: "guindy-porur" },
  { slug: "porur", name: "Porur", zone: "West & North-West Chennai", eta: "35–50 Minutes", pincodes: ["600116"], landmarks: "Mount Poonamallee Road, DLF IT Park", hubSlug: "guindy-porur" },
  { slug: "vadapalani", name: "Vadapalani", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600026"], landmarks: "Forum Vijaya Mall Area, 100 Feet Road", hubSlug: "guindy-porur" },
  { slug: "ashok-nagar", name: "Ashok Nagar", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600083"], landmarks: "Ashok Pillar, 100 Feet Road", hubSlug: "guindy-porur" },
  { slug: "mogappair", name: "Mogappair", zone: "West & North-West Chennai", eta: "35–50 Minutes", pincodes: ["600037"], landmarks: "Mogappair East & West, Nolambur", hubSlug: "anna-nagar" },
  { slug: "ambattur", name: "Ambattur", zone: "West & North-West Chennai", eta: "40–55 Minutes", pincodes: ["600053"], landmarks: "Ambattur Industrial Estate, OT", hubSlug: "anna-nagar" },
];

export const LOCATION_ZONES: ChennaiHub["zone"][] = [
  "Central Chennai",
  "South Chennai",
  "OMR & ECR Corridor",
  "West & North-West Chennai",
];

export function getLocationBySlug(slug: string) {
  const locality = CHENNAI_LOCALITIES.find((l) => l.slug === slug);
  if (locality) {
    const hub = CHENNAI_HUBS.find((h) => h.slug === locality.hubSlug);
    return {
      slug: locality.slug,
      name: locality.name,
      zone: locality.zone,
      eta: locality.eta,
      pincodes: locality.pincodes,
      landmarks: locality.landmarks,
      corridor: hub?.corridor || `${locality.name} Express Dispatch`,
      description:
        hub?.description ||
        `Same-day 30–60 minute express vape delivery across ${locality.name}, Chennai in plain tamper-evident packaging.`,
    };
  }

  const hub = CHENNAI_HUBS.find((h) => h.slug === slug);
  if (hub) {
    return {
      slug: hub.slug,
      name: hub.name,
      zone: hub.zone,
      eta: hub.eta,
      pincodes: hub.pincodes,
      landmarks: hub.keyAreas,
      corridor: hub.corridor,
      description: hub.description,
    };
  }

  return undefined;
}
