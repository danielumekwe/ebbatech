import { CONTACT, COMPANY_NAME, OG_IMAGE, SITE_URL, absoluteUrl } from "./site";

/** The Organization / LocalBusiness node, shared by the homepage, contact page and Lagos page. */
export function organizationNode() {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    alternateName: "Ebbatech",
    url: `${SITE_URL}/`,
    logo: absoluteUrl("/assets/logo.webp"),
    image: absoluteUrl(OG_IMAGE),
    telephone: "+2348034484931",
    email: CONTACT.emailHello,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.streetAddress,
      addressLocality: "Ikeja",
      addressRegion: "Lagos",
      addressCountry: "NG",
    },
    hasMap: CONTACT.mapsUrl,
    areaServed: { "@type": "Country", name: "Nigeria" },
    // TODO(business): add openingHoursSpecification once the opening hours are confirmed.
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", telephone: "+2348034484931", email: CONTACT.emailSales, areaServed: "NG", availableLanguage: "en" },
      { "@type": "ContactPoint", contactType: "customer service", telephone: "+2348034484931", email: CONTACT.emailHello, areaServed: "NG", availableLanguage: "en" },
    ],
  };
}
