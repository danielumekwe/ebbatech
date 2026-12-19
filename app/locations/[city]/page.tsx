import { notFound } from "next/navigation";
import LocationTemplate from "@/components/rebuild/location-template";
import { locationBySlug, locations } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

type Props = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Props) {
  const l = locationBySlug((await params).city);
  if (!l) notFound();
  return pageMetadata(l.path, l.title, l.description);
}

export default async function LocationPage({ params }: Props) {
  const l = locationBySlug((await params).city);
  if (!l) notFound();
  return <LocationTemplate l={l} />;
}
