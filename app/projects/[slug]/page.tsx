import { notFound } from "next/navigation";
import CaseStudyTemplate from "@/components/rebuild/case-study-template";
import { caseStudies, caseStudyBySlug } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) return {};
  return pageMetadata(c.path, c.title, c.description);
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) notFound();
  return <CaseStudyTemplate c={c} />;
}
