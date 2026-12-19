import HomeTemplate from "@/components/rebuild/home-template";
import { HOME_META } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

export const metadata = pageMetadata("/", HOME_META.title, HOME_META.description);

export default function HomePage() {
  return <HomeTemplate />;
}
