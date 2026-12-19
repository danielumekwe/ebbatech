import LegalTemplate from "@/components/rebuild/legal-template";
import { legalPages } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

const page = legalPages.privacy;

export const metadata = pageMetadata(page.path, page.title, page.description);

export default function Page() {
  return <LegalTemplate page={page} />;
}
