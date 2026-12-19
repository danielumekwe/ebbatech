import type { Metadata } from "next";
import { OG_IMAGE, SITE_NAME, SITE_URL, absoluteUrl, imageSize } from "./site";

/** Title and description are the originals from seo-audit.md; canonical is self-referencing. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const { width, height } = imageSize(OG_IMAGE);
  const url = absoluteUrl(path);
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_NG",
      title,
      description,
      url,
      images: [{ url: OG_IMAGE, width, height, alt: "Warehouse aisle lined with tall blue and orange pallet racks" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}
