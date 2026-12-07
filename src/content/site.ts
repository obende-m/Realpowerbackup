/**
 * Authoritative company details. Every fact on the site comes from the
 * company profile or the client brief. Edit here, not in components.
 */

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348036812193";

export const company = {
  legalName: "Real Power Backup Invention Limited",
  shortName: "Real Power",
  formerName: "Solar Energy Integrated",
  founded: 2007,
  rcNumber: "RC 7308976",
  tagline: "Powering Homes, Empowering Businesses, Sustaining the Future.",
  philosophy: "Energy is everything, and everything is energy.",
  managingDirector: {
    name: "Engr. Christopher Tunde Olaniran",
    role: "Managing Director",
  },
  yearsExperience: 18,
  systemsDelivered: 100,
  phones: [
    { display: "0803 681 2193", tel: "+2348036812193" },
    { display: "0701 286 2778", tel: "+2347012862778" },
  ],
  email: "realpowerlimited7@gmail.com",
  address: {
    lines: ["Suite 98, Turai Yaradua Block", "Wuye Ultra Modern Market", "Wuye, Abuja, FCT, Nigeria"],
    street: "Suite 98, Turai Yaradua Block, Wuye Ultra Modern Market",
    locality: "Wuye, Abuja",
    region: "Federal Capital Territory",
    country: "NG",
    mapQuery: "Wuye Ultra Modern Market, Wuye, Abuja, Nigeria",
  },
  whatsapp: {
    number: whatsappNumber,
    message: "Hello Real Power, I would like to enquire about your solar and power solutions.",
  },
} as const;

export const whatsappLink = (message: string = company.whatsapp.message) =>
  `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.mapQuery)}`;

/** Production URL; set NEXT_PUBLIC_SITE_URL once the domain is purchased. */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products & Solutions" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;
