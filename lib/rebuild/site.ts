import assets from "@/content/rebuild/assets.json";
import resized from "@/content/rebuild/resized.json";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ebbatech.com.ng").replace(/\/$/, "");
export const SITE_NAME = "Ebbatech Nigeria";
export const COMPANY_NAME = "Ebbatech Nigeria Limited";
export const TAGLINE = "Racking, shelving and storage solutions.";

export const CONTACT = {
  phoneDisplay: "+234 803 448 4931",
  phoneHref: "tel:+2348034484931",
  whatsappNumber: "2348034484931",
  emailHello: "hello@ebbatech.com.ng",
  emailSales: "sales@ebbatech.com.ng",
  address: "Ikeja, Lagos, Nigeria",
  streetAddress: "35 Alhaja Kofoworola Crescent, off Awolowo Way",
  fullAddress: "35 Alhaja Kofoworola Crescent, off Awolowo Way, Ikeja, Lagos, Nigeria",
  // TODO(business): replace with the verified Google Maps listing link once confirmed. This is an address search.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=35+Alhaja+Kofoworola+Crescent+Awolowo+Way+Ikeja+Lagos+Nigeria",
  boqMailto: "mailto:sales@ebbatech.com.ng?subject=BOQ%20or%20drawings%20for%20a%20quotation",
  whatsappHref: "https://wa.me/2348034484931",
} as const;

export const OG_IMAGE = "/assets/warehouse-home.webp";

type AssetInfo = { width?: number; height?: number; alt?: string };
const assetMap = assets as Record<string, AssetInfo>;

/** Intrinsic size of an original image, from asset-inventory.md. */
export function imageSize(src: string): { width: number; height: number } {
  const file = src.split("/").pop() as string;
  const a = assetMap[file];
  if (!a?.width || !a?.height) throw new Error(`No dimensions in asset inventory for ${src}`);
  return { width: a.width, height: a.height };
}

/** Alt text from the asset inventory (the n-th variant used on the live site). */
export function assetAlt(src: string, variant = 0): string {
  const file = src.split("/").pop() as string;
  const raw = (assetMap[file]?.alt || "").split(" — caption:")[0];
  const parts = raw.split("; ");
  return parts[variant] ?? parts[0];
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** srcset for an original image, using the smaller WebP copies in /assets/resized/ (the original is the largest candidate). */
export function srcSetFor(src: string): string | undefined {
  const key = src.replace(/^\/assets\//, "");
  const widths = (resized as Record<string, number[]>)[key];
  if (!widths?.length) return undefined;
  const base = key.replace(/\.[^.]+$/, "").replace("/", "__");
  const { width } = imageSize(src);
  return [...widths.map((w) => `/assets/resized/${base}-${w}.webp ${w}w`), `${src} ${width}w`].join(", ");
}
