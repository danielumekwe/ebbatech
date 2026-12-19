// Catalogue, Rack Finder and enquiry data. Product text is verbatim from
// functionality-audit.md ("Catalogue data (source: /solutions.mjs)").
import { assetAlt } from "./site";

export type Product = {
  id: string;
  name: string;
  category: string; // label shown on the card
  filter: "industrial" | "retail" | "residential" | "fabrication" | "safety";
  featured?: boolean;
  page?: string; // trailing-slash solution page, when one exists
  description: string;
  check: string; // "What to share with Ebbatech"
  details?: string;
  /** First image is the card image; any others appear in the details modal. */
  images: { src: string; alt: string; caption?: string }[];
};

const img = (src: string, caption?: string, variant = 0) => ({ src, alt: assetAlt(src, variant), caption });

export const products: Product[] = [
  {
    id: "selective-pallet-racking", name: "Selective Pallet Racking", category: "Industrial racking", filter: "industrial", featured: true,
    page: "/heavy-duty-pallet-racking/",
    description: "Adjustable pallet racking (APR) for operations that need direct access to individual pallets.",
    check: "Pallet sizes and loaded weights, clear height, aisle constraints, and forklift type and reach.",
    images: [img("/assets/selective.webp", undefined, 1)],
  },
  {
    id: "gondola-shelving", name: "Gondola Shelving", category: "Retail & commercial", filter: "retail", featured: true,
    page: "/gondola-shelving/",
    description: "Single- and double-sided display shelving for supermarkets, pharmacies and other shops.",
    check: "Product sizes and weights, wall or aisle placement, floor plan, and customer circulation.",
    images: [img("/assets/gondola.webp")],
  },
  {
    id: "medium-duty-shelving", name: "Medium-Duty Shelving", category: "Retail & commercial", filter: "retail", featured: true,
    page: "/medium-duty-shelving/",
    description: "Steel shelving for cartons, spare parts and stock that staff pick by hand.",
    check: "Heaviest item per shelf, carton dimensions, pick height, and replenishment access.",
    images: [img("/assets/medium.webp", undefined, 1)],
  },
  {
    id: "drive-in-pallet-racking", name: "Drive-In Pallet Racking", category: "Industrial racking", filter: "industrial",
    description: "Deep lanes for repeat pallets that can be stored and retrieved by lane.",
    check: "Number of pallets per stock line, stock rotation, forklift fit and manoeuvring space.",
    images: [img("/assets/deep-lane-entrance.webp", "Deep-lane racking entrance"), img("/assets/deep-lane-rail-detail.webp", "Rack rails and frame connections")],
  },
  {
    id: "gravity-flow-racking", name: "Gravity Flow Racking", category: "Industrial racking", filter: "industrial",
    description: "Gravity-fed lanes for first-in, first-out pallet rotation, with loading and picking at opposite ends.",
    check: "Pallet construction and condition, stock rotation, loads and aisle access at both ends.",
    images: [img("/assets/gravity-flow-lanes.webp", "Gravity flow lanes, illustration"), img("/assets/gravity-flow-overview.webp", "Pallet gravity flow overview")],
  },
  {
    id: "pallet-shuttle-racking", name: "Pallet Shuttle Racking", category: "Industrial racking", filter: "industrial",
    description: "Deep-lane pallet storage using a shuttle to move compatible pallets within each lane.",
    check: "Pallet type and condition, pallet volumes, throughput, lane rotation and handling equipment.",
    images: [img("/assets/pallet-shuttle-carriage.webp", "Pallet shuttle in a storage lane, illustration"), img("/assets/pallet-shuttle-overview.webp", "Pallet shuttle racking overview")],
  },
  {
    id: "cantilever-racking", name: "Cantilever Racking", category: "Industrial racking", filter: "industrial",
    page: "/cantilever-racking/",
    description: "Open-front racking for pipes, timber, steel profiles and other long stock.",
    check: "Stock length, shape and weight, number of items or bundles, handling equipment and available aisle space.",
    details: "Projecting arms support long items and leave the front clear for loading and retrieval. Ebbatech reviews how items will be supported, secured and handled before specifying a configuration.",
    images: [img("/assets/cantilever.webp", "Product illustration", 1)],
  },
  {
    id: "boltless-rivet-shelving", name: "Boltless Rivet Shelving", category: "Retail & commercial", filter: "retail",
    description: "Configurable shelf bays for boxes, bins and manual picking in stockrooms and workshops.",
    check: "Available footprint, item sizes and weights, and who needs to reach the upper shelves.",
    images: [img("/assets/boltless-shelf-kit.webp", "Boltless rivet shelving illustration"), img("/assets/galvanised-shelving.webp", "Metal shelving for cartons")],
  },
  {
    id: "slotted-angle-rack", name: "Slotted Angle Rack", category: "Retail & commercial", filter: "retail",
    page: "/slotted-angle-racks/",
    description: "Bolted steel shelving for cartons, parts and supplies in stockrooms, workshops and offices.",
    check: "Available floor and wall space, item dimensions and weights, preferred shelf spacing and the installation surface.",
    details: "Slotted steel uprights provide fixing points for shelf levels. Tell Ebbatech what each shelf will hold and how staff will access it so the layout can accommodate your items and day-to-day picking.",
    images: [img("/assets/slotted-angle.webp", "Product illustration", 1)],
  },
  {
    id: "mobile-archive-shelving", name: "Mobile Archive Shelving", category: "Retail & commercial", filter: "retail",
    page: "/mobile-archive-shelving/",
    description: "Shelving that opens an aisle where needed for dense storage of documents and records.",
    check: "How often records are retrieved, how many people need access at once, and floor suitability.",
    images: [img("/assets/mobile-archive-interior.webp", "Mobile archive aisle illustration"), img("/assets/mobile-archive-overview.webp", "Mobile archive shelving overview")],
  },
  {
    id: "home-garage-shelving", name: "Home & Garage Shelving", category: "Residential storage", filter: "residential",
    description: "Steel shelving for garages, pantries and utility rooms.",
    check: "Room dimensions, item sizes and weights, reach height, and wall or floor conditions.",
    images: [img("/assets/blue-stockroom-shelving.webp", "Blue steel shelving layout"), img("/assets/white-metal-shelving.webp", "White metal shelving bays")],
  },
  {
    id: "heavy-duty-steel-cabinet", name: "Heavy-Duty Steel Cabinet", category: "Fabrication & storage bins", filter: "fabrication",
    page: "/industrial-cabinets/",
    description: "Made-to-order steel cabinets for tools, spare parts and supplies in workshops and industrial facilities.",
    check: "Cabinet dimensions, item sizes and weights, preferred internal layout, access needs and required quantity.",
    details: "Ebbatech manufactures cabinets around what needs to be stored and who needs access. Discuss internal shelves or compartments, door and locking preferences, and the finish you need.",
    images: [img("/assets/steel-cabinet.webp", "Product illustration", 1)],
  },
  {
    id: "custom-steel-fabrication", name: "Custom Steel Fabrication", category: "Fabrication & storage bins", filter: "fabrication",
    page: "/custom-steel-fabrication/",
    description: "Made-to-order steel projects such as mesh stillages and purpose-built storage frames.",
    check: "Intended use, dimensions, loads, quantities, finish and any forklift or site access requirements.",
    details: "Share a sketch, drawing or reference photo with Ebbatech. We review the application, handling method, required finish and site conditions to scope the fabrication and quotation.",
    images: [img("/assets/custom-fabrication.webp", "Ebbatech design concept", 0)],
  },
  {
    id: "storage-bins", name: "Storage Bins", category: "Fabrication & storage bins", filter: "fabrication",
    page: "/plastic-storage-bins/",
    description: "Storage bins for organising fasteners, spare parts and other small items on shelves, workbenches or in cabinets.",
    check: "Item sizes, quantities, shelf or cabinet dimensions, and any colour, stackability or labelling preferences.",
    details: "Ebbatech supplies bins for workshop, stockroom and picking areas. Discuss bin sizes and open-front or stackable options based on what needs to fit and how often it is picked.",
    images: [img("/assets/storage-bins.webp", "Product illustration", 1)],
  },
  {
    id: "rack-aisle-protection", name: "Rack & Aisle Protection", category: "Safety protection", filter: "safety",
    description: "Column guards, rack nets and aisle barriers for existing or planned storage areas.",
    check: "Rack layout, handling equipment routes, impact points and pedestrian access.",
    images: [img("/assets/pallet-racking-end-bay.webp", "Loaded pallet rack with end protection"), img("/assets/high-bay-project.webp", "High-bay racking installation")],
  },
];

export const filters = [
  { id: "featured", label: "Featured" },
  { id: "industrial", label: "Industrial racking" },
  { id: "retail", label: "Retail & commercial" },
  { id: "residential", label: "Residential" },
  { id: "fabrication", label: "Fabrication & bins" },
  { id: "all", label: "All products" },
] as const;
export type FilterId = (typeof filters)[number]["id"];

export function productsFor(filter: FilterId): Product[] {
  if (filter === "all") return products;
  if (filter === "featured") return products.filter((p) => p.featured);
  return products.filter((p) => p.filter === filter);
}

// ---------------------------------------------------------------- enquiry maps
// From the original enquiry-sources.mjs (verified: no differences).
export const SOLUTION_SOURCE: Record<string, { interest: string; label: string }> = {
  "shelving-in-nigeria": { interest: "Shelving Systems", label: "Shelving in Nigeria" },
  "warehouse-racking": { interest: "Industrial Pallet Racking", label: "Warehouse Racking" },
  "heavy-duty-pallet-racking": { interest: "Selective Pallet Racking", label: "Heavy Duty Pallet Racking" },
  "medium-duty-shelving": { interest: "Medium-Duty Shelving", label: "Medium Duty Shelving" },
  "slotted-angle-racks": { interest: "Slotted Angle Rack", label: "Slotted Angle Racks" },
  "supermarket-shelving": { interest: "Supermarket Shelving", label: "Supermarket Shelving" },
  "gondola-shelving": { interest: "Gondola Shelving", label: "Gondola Shelving" },
  "cantilever-racking": { interest: "Cantilever Racking", label: "Cantilever Racking" },
  "mobile-archive-shelving": { interest: "Mobile Archive Shelving", label: "Mobile Archive Shelving" },
  "warehouse-mezzanine": { interest: "Warehouse Mezzanine Floors", label: "Warehouse Mezzanine Floors" },
  "industrial-cabinets": { interest: "Heavy-Duty Steel Cabinet", label: "Industrial Steel Cabinets" },
  "plastic-storage-bins": { interest: "Storage Bins", label: "Plastic Storage Bins" },
  "warehouse-layout-design": { interest: "CAD Warehouse Layout Design", label: "Warehouse CAD Layout Design" },
  "custom-steel-fabrication": { interest: "Custom Steel Fabrication", label: "Custom Steel Fabrication" },
  "rack-installation": { interest: "Installation or Relocation", label: "Warehouse Rack Installation" },
};

// From the original enquiry-sources.mjs (verified: no differences).
export const MARKET_LOCATION: Record<string, string> = {
  lagos: "Lagos State",
  ogun: "Ogun State",
  abuja: "Abuja, FCT",
  "port-harcourt": "Port Harcourt, Rivers State",
  kano: "Kano State",
  ibadan: "Ibadan, Oyo State",
  "onitsha-nnewi": "Onitsha or Nnewi, Anambra State",
  aba: "Aba, Abia State",
  "benin-city": "Benin City, Edo State",
  warri: "Warri, Delta State",
  uyo: "Uyo, Akwa Ibom State",
  enugu: "Enugu State",
  kaduna: "Kaduna State",
  sokoto: "Sokoto State",
  ilorin: "Ilorin, Kwara State",
};

// ---------------------------------------------------------------- rack finder
// Ported from the original solutions.mjs (finderFields, recommend, makeDraft, whatsappUrl).
export const reviewInterest = "CAD Warehouse Layout Design";

export const finderFields = {
  facility: {
    label: "Facility",
    options: {
      warehouse: "Warehouse or distribution centre", factory: "Factory or workshop",
      retail: "Supermarket, shop or pharmacy", archive: "Office or archive",
      residential: "Home, garage or pantry",
    },
  },
  space: {
    label: "Space",
    options: {
      compact: "Limited floor space", vertical: "High ceiling or vertical space",
      open: "Open floor space", unknown: "Space to be measured",
    },
  },
  goods: {
    label: "Stored goods",
    options: {
      pallet: "Palletised inventory", long: "Long stock: pipes, timber or profiles",
      cartons: "Cartons, tools or bins", merchandise: "Retail merchandise for display",
      files: "Files and records", household: "Household items",
    },
  },
  access: {
    label: "Access",
    options: {
      direct: "Direct forklift access to every pallet", dense: "Deep lanes for repeat pallets",
      fifo: "First-in, first-out pallet rotation", hand: "Hand picking or customer access",
      occasional: "Occasional access", unknown: "Access needs to be confirmed",
    },
  },
} as const;

export type FinderKey = keyof typeof finderFields;
export type Profile = Record<FinderKey, string>;

const productById: Record<string, Product> = {
  selective: products.find((p) => p.id === "selective-pallet-racking")!,
  gondola: products.find((p) => p.id === "gondola-shelving")!,
  medium: products.find((p) => p.id === "medium-duty-shelving")!,
  "drive-in": products.find((p) => p.id === "drive-in-pallet-racking")!,
  flow: products.find((p) => p.id === "gravity-flow-racking")!,
  shuttle: products.find((p) => p.id === "pallet-shuttle-racking")!,
  cantilever: products.find((p) => p.id === "cantilever-racking")!,
  boltless: products.find((p) => p.id === "boltless-rivet-shelving")!,
  slotted: products.find((p) => p.id === "slotted-angle-rack")!,
  archive: products.find((p) => p.id === "mobile-archive-shelving")!,
  home: products.find((p) => p.id === "home-garage-shelving")!,
};

export type Shortlist = { items: { product: Product; reason: string }[]; note: string; interest: string };
type Pick = [string, string];

function shortlist(items: Pick[], note: string): Shortlist {
  return {
    items: items.map(([id, reason]) => ({ product: productById[id], reason })),
    note,
    interest: items.length ? productById[items[0][0]].name : reviewInterest,
  };
}

const palletAccess = new Set(["direct", "dense", "fifo"]);

export function recommend(profile: Profile): Shortlist {
  const { facility, space, goods, access } = profile;
  for (const key of Object.keys(finderFields) as FinderKey[]) {
    if (!Object.hasOwn(finderFields[key].options, profile[key])) throw new TypeError("Select all four rack finder inputs.");
  }
  const industrial = facility === "warehouse" || facility === "factory";
  const spaceNote = {
    compact: "Measure the usable footprint, access routes and aisle widths before choosing a layout.",
    vertical: "Confirm usable clear height, overhead obstructions and equipment reach before using upper levels.",
    open: "Confirm the layout around circulation, replenishment routes and any fixed obstructions.",
    unknown: "Measure the usable floor area and clear height so Ebbatech can assess the layout.",
  }[space as "compact" | "vertical" | "open" | "unknown"];

  if ((goods === "pallet" || goods === "long") && !industrial) {
    const note =
      facility === "retail"
        ? "Ask Ebbatech to review a back-of-house receiving and storage area for these goods."
        : "Ask Ebbatech to review the site and handling arrangements for these goods.";
    return shortlist([], note + " " + spaceNote);
  }
  if ((goods === "pallet" && access === "hand") || (goods !== "pallet" && palletAccess.has(access))) {
    return shortlist(
      [],
      "The goods and access needs point to different systems. Confirm how items arrive, how they are picked and what equipment will be used. " + spaceNote,
    );
  }
  if (goods === "pallet") {
    if (access === "dense") {
      const drive: Pick = ["drive-in", "Compare drive-in lanes if fewer stock lines can be grouped and retrieved together. Confirm stock rotation and forklift access."];
      const shuttle: Pick = ["shuttle", "Compare shuttle lanes for repeat pallets where storage density and throughput matter. Confirm pallet compatibility and handling equipment."];
      return shortlist(space === "compact" ? [shuttle, drive] : [drive, shuttle], spaceNote);
    }
    if (access === "fifo") {
      return shortlist([["flow", "Gravity flow supports first-in, first-out rotation. Check that both loading and picking ends can be reached safely."]], spaceNote);
    }
    const reason =
      access === "direct"
        ? "Selective racking provides direct access to individual pallets from the working aisle."
        : "Use selective racking as a starting point while you confirm pallet access and stock rotation.";
    return shortlist([["selective", reason]], spaceNote);
  }
  if (goods === "long") {
    return shortlist([["cantilever", "Open-front arms suit long goods. Confirm length, support points and a safe way to handle and restrain the stock."]], spaceNote);
  }
  if (goods === "merchandise") {
    if (facility === "retail") {
      const reason =
        space === "compact"
          ? "Start by comparing single-sided wall bays. Check aisle and customer access before adding floor displays."
          : "Compare single-sided wall bays and double-sided aisle displays based on how customers move through the shop.";
      return shortlist([["gondola", reason]], spaceNote);
    }
    if (facility !== "residential") {
      return shortlist([["gondola", "Consider gondolas if customers need to browse the merchandise. Confirm where the display will sit."]], spaceNote);
    }
    return shortlist([["home", "Compare home shelving for household display and storage. Check shelf depth and item weights."]], spaceNote);
  }
  if (facility === "residential" || goods === "household") {
    return shortlist([["home", "Compare steel shelving for individually accessible household items. Keep frequently used items within easy reach."]], spaceNote);
  }
  if (goods === "files") {
    const fixed: Pick = ["slotted", "Fixed shelving gives direct access to frequently retrieved records."];
    const mobile: Pick = ["archive", "Mobile bays can make better use of limited floor space when users can share an aisle. Check floor suitability and simultaneous access needs."];
    const compareMobile = space === "compact" || access === "occasional";
    return shortlist(compareMobile ? [mobile, fixed] : [fixed], spaceNote);
  }
  const boltless: Pick = ["boltless", "Configurable bays help organise cartons and bins for manual picking."];
  const medium: Pick = ["medium", "Compare medium-duty shelving for cartons, stock and tools. Confirm item weights and shelf requirements."];
  return shortlist(industrial && space !== "compact" ? [medium, boltless] : [boltless, medium], spaceNote);
}

/** Sentence printed under the shortlist in the approved design. */
export const FINDER_CLOSING = "Ebbatech confirms system fit, dimensions and load ratings after reviewing your site and goods.";

export function finderSummary(profile: Profile): string {
  return (Object.keys(finderFields) as FinderKey[])
    .map((key) => finderFields[key].label + ": " + (finderFields[key].options as Record<string, string>)[profile[key]])
    .join("\n");
}

// ------------------------------------------------------------ WhatsApp draft
export type EnquiryValues = { name: string; company: string; location: string; interest: string; details: string };

export function makeDraft(values: EnquiryValues, interests: string[], enquiryContext = ""): string {
  const name = values.name.trim();
  const company = values.company.trim();
  const location = values.location.trim();
  const interest = values.interest.trim();
  const details = values.details.trim();
  if (!name || !location || !details || !interests.includes(interest)) return "";
  return [
    "Hello Ebbatech Nigeria, I\u2019d like to discuss a storage project.",
    "Name: " + name + (company ? "\nCompany: " + company : ""),
    "Project location: " + location + "\nService or product: " + interest,
    "Project details: " + details,
    enquiryContext,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function whatsappUrl(draft: string): string {
  const message = draft.trim();
  return message ? "https://wa.me/2348034484931?text=" + encodeURIComponent(message.toWellFormed()) : "";
}
