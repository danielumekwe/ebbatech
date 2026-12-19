import { notFound } from "next/navigation";
import SolutionTemplate from "@/components/rebuild/solution-template";
import { solutionBySlug, solutions } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ solution: s.slug }));
}

type Props = { params: Promise<{ solution: string }> };

export async function generateMetadata({ params }: Props) {
  const s = solutionBySlug((await params).solution);
  if (!s) notFound();
  return pageMetadata(s.path, s.title, s.description);
}

export default async function SolutionPage({ params }: Props) {
  const s = solutionBySlug((await params).solution);
  if (!s) notFound();
  return <SolutionTemplate s={s} />;
}
