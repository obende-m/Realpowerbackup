import type { Metadata } from "next";

import { company, siteUrl } from "@/content/site";

const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: `${company.legalName}: solar and power backup engineering` };

/** Page metadata with canonical URL, Open Graph and Twitter cards. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: company.legalName,
      title: `${title} | Real Power`,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: `${title} | Real Power`, description, images: [ogImage.url] },
  };
}

export function localBusinessJsonLd() {
  const url = siteUrl().toString().replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${url}/#organization`,
    name: company.legalName,
    alternateName: ["Real Power", company.formerName],
    slogan: company.tagline,
    description:
      "Design, supply, installation, maintenance and repair of solar power systems, inverter and UPS backup systems, batteries and electrical installations in Nigeria.",
    url,
    logo: `${url}/brand/logo.png`,
    image: `${url}/og.jpg`,
    foundingDate: String(company.founded),
    email: company.email,
    telephone: company.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      addressCountry: company.address.country,
    },
    areaServed: { "@type": "Country", name: "Nigeria" },
    founder: undefined,
    employee: {
      "@type": "Person",
      name: company.managingDirector.name,
      jobTitle: company.managingDirector.role,
    },
    knowsAbout: [
      "Solar power systems",
      "Inverter backup systems",
      "Uninterruptible power supply",
      "Solar street lighting",
      "Solar-powered boreholes",
      "Energy audits",
      "Electrical installations",
    ],
  };
}
