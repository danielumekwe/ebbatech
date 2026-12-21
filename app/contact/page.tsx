import ContactTemplate from "@/components/rebuild/contact-template";
import { contact } from "@/lib/rebuild/pages";
import { pageMetadata } from "@/lib/rebuild/seo";

export const metadata = pageMetadata(contact.path, contact.title, contact.description);

export default function ContactPage() {
  return <ContactTemplate />;
}
