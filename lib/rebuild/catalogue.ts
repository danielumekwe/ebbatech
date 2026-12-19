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
    // TODO(copy): the live site shows a longer `details` paragraph in this modal; it is not in the handover inventory.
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
    // TODO(copy): longer `details` paragraph not in the inventory.
    images: [img("/assets/steel-cabinet.webp", "Product illustration", 1)],
  },
  {
    id: "custom-steel-fabrication", name: "Custom Steel Fabrication", category: "Fabrication & storage bins", filter: "fabrication",
    page: "/custom-steel-fabrication/",
    description: "Made-to-order steel projects such as mesh stillages and purpose-built storage frames.",
    check: "Intended use, dimensions, loads, quantities, finish and any forklift or site access requirements.",
    // TODO(copy): longer `details` paragraph not in the inventory.
    images: [img("/assets/custom-fabrication.webp", "Ebbatech design concept", 1)],
  },
  {
    id: "storage-bins", name: "Storage Bins", category: "Fabrication & storage bins", filter: "fabrication",
    page: "/plastic-storage-bins/",
    description: "Storage bins for organising fasteners, spare parts and other small items on shelves, workbenches or in cabinets.",
    check: "Item sizes, quantities, shelf or cabinet dimensions, and any colour, stackability or labelling preferences.",
    // TODO(copy): longer `details` paragraph not in the inventory.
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
// NOTE: the original enquiry-sources.mjs is not in the handover. Only
// gondola-shelving, lagos and onitsha-nnewi were verified; the rest are
// reconstructed to the same pattern and must be confirmed.
export const SOLUTION_INTEREST: Record<string, string> = {
  "shelving-in-nigeria": "Shelving Systems",
  "medium-duty-shelving": "Medium-Duty Shelving",
  "slotted-angle-racks": "Slotted Angle Rack",
  "supermarket-shelving": "Supermarket Shelving",
  "gondola-shelving": "Gondola Shelving",
  "mobile-archive-shelving": "Mobile Archive Shelving",
  "warehouse-racking": "Industrial Pallet Racking",
  "heavy-duty-pallet-racking": "Selective Pallet Racking",
  "cantilever-racking": "Cantilever Racking",
  "warehouse-mezzanine": "Warehouse Mezzanine Floors",
  "industrial-cabinets": "Heavy-Duty Steel Cabinet",
  "plastic-storage-bins": "Storage Bins",
  "warehouse-layout-design": "CAD Warehouse Layout Design",
  "custom-steel-fabrication": "Custom Steel Fabrication",
  "rack-installation": "Installation or Relocation",
};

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
// NOTE: recommend() in the original solutions.mjs is not in the handover. Only
// "Warehouse + High ceiling + Palletised + Direct forklift access" ->
// "Selective Pallet Racking" is verified. The rules below follow the product
// descriptions; confirm them with Ebbatech.
export type Selection = { facility: string; space: string; goods: string; access: string };

const byName = (n: string) => products.find((p) => p.name === n) as Product;

export const SELECTIVE_GUIDANCE = [
  "Selective racking provides direct access to individual pallets from the working aisle.",
  "Confirm usable clear height, overhead obstructions and equipment reach before using upper levels.",
];
export const FINDER_CLOSING = "Ebbatech confirms system fit, dimensions and load ratings after reviewing your site and goods.";

export type Recommendation = { product: Product; guidance: string[] };

export function recommend(sel: Selection, fields: { name: string; options: string[] }[]): Recommendation[] {
  const opt = (name: keyof Selection) => fields.find((f) => f.name === name)!.options.indexOf(sel[name]);
  const facility = opt("facility"), space = opt("space"), goods = opt("goods"), access = opt("access");
  const names: string[] = [];
  const add = (...n: string[]) => n.forEach((x) => !names.includes(x) && names.push(x));

  if (goods === 1) {
    // Palletised inventory
    if (access === 2) add("Drive-In Pallet Racking", ...(space === 2 || space === 3 ? ["Pallet Shuttle Racking"] : []));
    else if (access === 3) add("Gravity Flow Racking");
    else if (access === 5) add("Drive-In Pallet Racking", "Pallet Shuttle Racking");
    else add("Selective Pallet Racking");
  } else if (goods === 2) {
    add("Cantilever Racking");
  } else if (goods === 3) {
    if (facility === 5) add("Home & Garage Shelving");
    else add("Medium-Duty Shelving", "Boltless Rivet Shelving", "Slotted Angle Rack");
  } else if (goods === 4) {
    add("Gondola Shelving");
    if (facility === 1) add("Medium-Duty Shelving");
  } else if (goods === 5) {
    if (space === 1 || access === 5) add("Mobile Archive Shelving", "Slotted Angle Rack");
    else add("Slotted Angle Rack", "Mobile Archive Shelving");
  } else if (goods === 6) {
    add("Home & Garage Shelving");
  }

  return names.map((n) => {
    const product = byName(n);
    const guidance =
      n === "Selective Pallet Racking"
        ? [...SELECTIVE_GUIDANCE, FINDER_CLOSING]
        : // TODO(copy): the original per-system guidance text is not in the handover.
          [product.description, `Share: ${product.check}`, FINDER_CLOSING];
    return { product, guidance };
  });
}
