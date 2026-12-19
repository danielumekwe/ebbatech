import type { MetadataRoute } from "next";
import { allPaths } from "@/lib/rebuild/pages";
import { absoluteUrl } from "@/lib/rebuild/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 }));
}
