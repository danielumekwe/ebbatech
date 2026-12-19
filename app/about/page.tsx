import AboutTemplate from "@/components/rebuild/about-template";
import { about } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

export const metadata = pageMetadata(about.path, about.title, about.description);

export default function AboutPage() {
  return <AboutTemplate />;
}
