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
  { slug: "teynampet", name: "Teynampet", zone: "Central Chennai", eta: "20–35 Minutes", pincodes: ["600018"], landmarks: "Anna Flyover, Mount Road, Eldams Road", hubSlug: "alwarpet-mylapore" },
  { slug: "gopalapuram", name: "Gopalapuram", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600086"], landmarks: "Avvai Shanmugam Salai, Conran Smith Road", hubSlug: "alwarpet-mylapore" },
  { slug: "triplicane", name: "Triplicane", zone: "Central Chennai", eta: "25–40 Minutes", pincodes: ["600005"], landmarks: "Wallajah Road, Marina Beach Road, Triplicane High Road", hubSlug: "alwarpet-mylapore" },
  { slug: "chetpet", name: "Chetpet", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600031"], landmarks: "Chetpet Eco Park, Harrington Road, Spur Tank Road", hubSlug: "nungambakkam" },
  { slug: "nandanam", name: "Nandanam", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600035"], landmarks: "Anna Salai, CIT Nagar, Chamiers Road", hubSlug: "t-nagar" },
  { slug: "saidapet", name: "Saidapet", zone: "Central Chennai", eta: "25–40 Minutes", pincodes: ["600015"], landmarks: "Little Mount, Anna Salai, Jones Road", hubSlug: "t-nagar" },
  { slug: "choolaimedu", name: "Choolaimedu", zone: "Central Chennai", eta: "25–35 Minutes", pincodes: ["600094"], landmarks: "Nelson Manickam Road, Mehta Nagar", hubSlug: "nungambakkam" },

  // South Chennai
  { slug: "adyar", name: "Adyar", zone: "South Chennai", eta: "25–35 Minutes", pincodes: ["600020"], landmarks: "Gandhi Nagar, LB Road, Sardar Patel Road", hubSlug: "adyar" },
  { slug: "velachery", name: "Velachery", zone: "South Chennai", eta: "30–45 Minutes", pincodes: ["600042"], landmarks: "Velachery Bypass, Phoenix Marketcity Area", hubSlug: "velachery" },
  { slug: "besant-nagar", name: "Besant Nagar", zone: "South Chennai", eta: "30–40 Minutes", pincodes: ["600090"], landmarks: "Elliot's Beach, 4th Main Road", hubSlug: "besant-nagar-ecr" },
  { slug: "kotturpuram", name: "Kotturpuram", zone: "South Chennai", eta: "25–35 Minutes", pincodes: ["600085"], landmarks: "Anna Centenary Library Area, River View Road", hubSlug: "adyar" },
  { slug: "ra-puram", name: "RA Puram", zone: "South Chennai", eta: "25–35 Minutes", pincodes: ["600028"], landmarks: "Greenways Road, 2nd Main Road", hubSlug: "alwarpet-mylapore" },
  { slug: "madipakkam", name: "Madipakkam", zone: "South Chennai", eta: "35–50 Minutes", pincodes: ["600091"], landmarks: "Bazaar Main Road, Medavakkam Main Road", hubSlug: "velachery" },
  { slug: "chromepet", name: "Chromepet", zone: "South Chennai", eta: "40–55 Minutes", pincodes: ["600044"], landmarks: "GST Road, MIT Flyover", hubSlug: "velachery" },
  { slug: "tambaram", name: "Tambaram", zone: "South Chennai", eta: "45–60 Minutes", pincodes: ["600045"], landmarks: "Tambaram Sanatorium, East Tambaram", hubSlug: "velachery" },
  { slug: "nanganallur", name: "Nanganallur", zone: "South Chennai", eta: "35–50 Minutes", pincodes: ["600061"], landmarks: "100 Feet Road, Pazhavanthangal, Independence Park", hubSlug: "velachery" },
  { slug: "pallikaranai", name: "Pallikaranai", zone: "South Chennai", eta: "35–50 Minutes", pincodes: ["600100"], landmarks: "Velachery-Tambaram Road, Kamakoti Nagar", hubSlug: "velachery" },
  { slug: "medavakkam", name: "Medavakkam", zone: "South Chennai", eta: "40–55 Minutes", pincodes: ["600100"], landmarks: "Medavakkam Koot Road, Perumbakkam Link", hubSlug: "velachery" },
  { slug: "pallavaram", name: "Pallavaram", zone: "South Chennai", eta: "40–55 Minutes", pincodes: ["600043"], landmarks: "GST Road, Airport Zone, Cantonment", hubSlug: "velachery" },
  { slug: "keelkattalai", name: "Keelkattalai", zone: "South Chennai", eta: "35–50 Minutes", pincodes: ["600117"], landmarks: "Medavakkam Main Road, Kovilambakkam", hubSlug: "velachery" },

  // OMR & ECR Corridor
  { slug: "omr-thoraipakkam", name: "OMR (Thoraipakkam)", zone: "OMR & ECR Corridor", eta: "35–50 Minutes", pincodes: ["600097"], landmarks: "OMR IT Expressway, Okkiyampet", hubSlug: "omr-thoraipakkam" },
  { slug: "perungudi", name: "Perungudi", zone: "OMR & ECR Corridor", eta: "30–45 Minutes", pincodes: ["600096"], landmarks: "World Trade Center OMR, Kandanchavadi", hubSlug: "omr-thoraipakkam" },
  { slug: "sholinganallur", name: "Sholinganallur", zone: "OMR & ECR Corridor", eta: "40–55 Minutes", pincodes: ["600119"], landmarks: "ELCOT IT Park, Sholinganallur Junction", hubSlug: "omr-thoraipakkam" },
  { slug: "thiruvanmiyur", name: "Thiruvanmiyur", zone: "OMR & ECR Corridor", eta: "30–45 Minutes", pincodes: ["600041"], landmarks: "Tidel Park, East Coast Road Start", hubSlug: "besant-nagar-ecr" },
  { slug: "ecr-neelankarai", name: "ECR (Neelankarai)", zone: "OMR & ECR Corridor", eta: "40–60 Minutes", pincodes: ["600115"], landmarks: "Neelankarai Beach Road, Palavakkam", hubSlug: "besant-nagar-ecr" },
  { slug: "navalur", name: "Navalur", zone: "OMR & ECR Corridor", eta: "45–60 Minutes", pincodes: ["600130"], landmarks: "Marina Mall OMR, Siruseri", hubSlug: "omr-thoraipakkam" },
  { slug: "taramani", name: "Taramani", zone: "OMR & ECR Corridor", eta: "30–40 Minutes", pincodes: ["600113"], landmarks: "IIT Madras Research Park, TIDEL Park, Ascendas", hubSlug: "omr-thoraipakkam" },
  { slug: "karapakkam", name: "Karapakkam", zone: "OMR & ECR Corridor", eta: "35–50 Minutes", pincodes: ["600097"], landmarks: "OMR IT Corridor, Dollar Stop, Tech Parks", hubSlug: "omr-thoraipakkam" },
  { slug: "siruseri", name: "Siruseri", zone: "OMR & ECR Corridor", eta: "45–60 Minutes", pincodes: ["603103"], landmarks: "SIPCOT IT Park, Egattur, Padur", hubSlug: "omr-thoraipakkam" },
  { slug: "palavakkam", name: "Palavakkam", zone: "OMR & ECR Corridor", eta: "35–50 Minutes", pincodes: ["600041"], landmarks: "ECR Main Road, VGP Layout, Periyar Salai", hubSlug: "besant-nagar-ecr" },
  { slug: "kottivakkam", name: "Kottivakkam", zone: "OMR & ECR Corridor", eta: "30–45 Minutes", pincodes: ["600041"], landmarks: "East Coast Road, Venkateswara Nagar", hubSlug: "besant-nagar-ecr" },
  { slug: "injambakkam", name: "Injambakkam", zone: "OMR & ECR Corridor", eta: "40–60 Minutes", pincodes: ["600115"], landmarks: "VGP Golden Beach Road, Akkarai Link", hubSlug: "besant-nagar-ecr" },
  { slug: "kelambakkam", name: "Kelambakkam", zone: "OMR & ECR Corridor", eta: "50–60 Minutes", pincodes: ["603103"], landmarks: "OMR South Junction, Thaiyur, Chettinad Hospital Area", hubSlug: "omr-thoraipakkam" },

  // West & North-West Chennai
  { slug: "anna-nagar", name: "Anna Nagar", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600040"], landmarks: "2nd Avenue, Tower Park, Roundtana", hubSlug: "anna-nagar" },
  { slug: "guindy", name: "Guindy", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600032"], landmarks: "Guindy Industrial Estate, Kathipara", hubSlug: "guindy-porur" },
  { slug: "porur", name: "Porur", zone: "West & North-West Chennai", eta: "35–50 Minutes", pincodes: ["600116"], landmarks: "Mount Poonamallee Road, DLF IT Park", hubSlug: "guindy-porur" },
  { slug: "vadapalani", name: "Vadapalani", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600026"], landmarks: "Forum Vijaya Mall Area, 100 Feet Road", hubSlug: "guindy-porur" },
  { slug: "ashok-nagar", name: "Ashok Nagar", zone: "West & North-West Chennai", eta: "30–40 Minutes", pincodes: ["600083"], landmarks: "Ashok Pillar, 100 Feet Road", hubSlug: "guindy-porur" },
  { slug: "mogappair", name: "Mogappair", zone: "West & North-West Chennai", eta: "35–50 Minutes", pincodes: ["600037"], landmarks: "Mogappair East & West, Nolambur", hubSlug: "anna-nagar" },
  { slug: "ambattur", name: "Ambattur", zone: "West & North-West Chennai", eta: "40–55 Minutes", pincodes: ["600053"], landmarks: "Ambattur Industrial Estate, OT", hubSlug: "anna-nagar" },
  { slug: "kk-nagar", name: "K.K. Nagar", zone: "West & North-West Chennai", eta: "30–45 Minutes", pincodes: ["600078"], landmarks: "PT Rajan Salai, Munusamy Salai, Double Tank", hubSlug: "guindy-porur" },
  { slug: "valasaravakkam", name: "Valasaravakkam", zone: "West & North-West Chennai", eta: "35–50 Minutes", pincodes: ["600087"], landmarks: "Arcot Road, Alwarthirunagar", hubSlug: "guindy-porur" },
  { slug: "virugambakkam", name: "Virugambakkam", zone: "West & North-West Chennai", eta: "30–45 Minutes", pincodes: ["600092"], landmarks: "Kaliamman Koil Street, Chinmaya Nagar", hubSlug: "guindy-porur" },
  { slug: "koyambedu", name: "Koyambedu", zone: "West & North-West Chennai", eta: "30–45 Minutes", pincodes: ["600107"], landmarks: "VR Chennai Mall Area, CMBT Junction, 100 Feet Road", hubSlug: "anna-nagar" },
  { slug: "ramapuram", name: "Ramapuram", zone: "West & North-West Chennai", eta: "35–50 Minutes", pincodes: ["600089"], landmarks: "DLF Cybercity, Mount Poonamallee Road", hubSlug: "guindy-porur" },
  { slug: "perambur", name: "Perambur", zone: "West & North-West Chennai", eta: "35–50 Minutes", pincodes: ["600011"], landmarks: "Paper Mills Road, Sembium, Jawahar Nagar", hubSlug: "anna-nagar" },
  { slug: "kolathur", name: "Kolathur", zone: "West & North-West Chennai", eta: "40–55 Minutes", pincodes: ["600099"], landmarks: "Retteri Junction, 200 Feet Ring Road", hubSlug: "anna-nagar" },
];

export const LOCATION_ZONES: ChennaiHub["zone"][] = [
  "Central Chennai",
  "South Chennai",
  "OMR & ECR Corridor",
  "West & North-West Chennai",
];

export function getAllLocationSlugs(): string[] {
  return [
    ...new Set([
      ...CHENNAI_LOCALITIES.map((l) => l.slug),
      ...CHENNAI_HUBS.map((h) => h.slug),
    ]),
  ];
}

export function getNearbyLocations(
  currentSlug: string,
  zone: ChennaiHub["zone"],
  limit = 12
): ChennaiLocality[] {
  const sameZone = CHENNAI_LOCALITIES.filter(
    (l) => l.slug !== currentSlug && l.zone === zone
  );
  const otherZones = CHENNAI_LOCALITIES.filter(
    (l) => l.slug !== currentSlug && l.zone !== zone
  );
  return [...sameZone, ...otherZones].slice(0, limit);
}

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
      hubSlug: locality.hubSlug,
      corridor: hub?.corridor || `${locality.name} Express Dispatch`,
      description: `Order 100% authentic, QR-verified disposable vapes, refillable pod systems, and imported e-liquids in ${locality.name}, Chennai (${locality.pincodes.join(", ")}). Dispatched via our ${hub?.corridor || `${locality.zone} Express Hub`} near ${locality.landmarks} in ${locality.eta} with plain, tamper-evident packaging.`,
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
      hubSlug: hub.slug,
      corridor: hub.corridor,
      description: hub.description,
    };
  }

  return undefined;
}
