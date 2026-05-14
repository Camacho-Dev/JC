import { CONTACT, company } from "@/lib/data";
import { getSiteUrl } from "@/lib/siteUrl";

export function OrganizationJsonLd() {
  const url = getSiteUrl();
  const payload = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "JC Constructora",
    url,
    description: company.summary,
    email: CONTACT.email,
    telephone: CONTACT.phone.replace(/\s/g, " "),
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address,
      addressCountry: "DO",
    },
    areaServed: "DO",
    sameAs: [] as string[],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />
  );
}
