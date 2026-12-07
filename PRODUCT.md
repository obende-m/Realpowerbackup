# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, served with equal weight (confirmed):

- **Institutional buyers.** Procurement, facilities and programme staff at federal ministries, national agencies, schools, hospitals, religious bodies and international organisations. They are evaluating a contractor and need proof of capability, scale and accountability before they shortlist.
- **Homes and businesses.** Homeowners, estate residents and business owners, mainly in Abuja, who are tired of grid outages and generator costs. They want a reliable installer who will size the system properly and keep it running.

Both read the site mostly on phones, often on mobile data.

## Product Purpose

The corporate website for Real Power Backup Invention Limited (RC 7308976, Abuja), a solar and power backup engineering company founded in 2007 as Solar Energy Integrated. The company designs, supplies, installs, maintains and repairs solar power systems, inverters, UPS systems, batteries, solar street lighting, solar boreholes and electrical installations.

Success: a qualified visitor contacts the company. The quote form, WhatsApp and phone carry equal weight (confirmed).

## Positioning

Lead claim (delegated to design judgement, not stated by the client): **engineering proven at institutional scale.** Real Power has delivered systems for federal ministries, the Transmission Company of Nigeria, the Rural Electrification Agency and a Johns Hopkins-sponsored programme, and the same engineers, led by a COREN-certified engineer, size and install systems for homes and businesses. Supporting points: systems sized to the real load, other installers use Real Power as their technical support partner, and the company maintains what it installs.

## Operating Context

- Nigerian market: frequent grid outages, generator dependence, WhatsApp as a primary business channel.
- Institutional buyers compare contractors on track record, registration and certified engineering.
- Enquiries arrive by the quote form (email delivery), WhatsApp and phone.

## Capabilities and Constraints

- Site: Next.js 16, Tailwind 4, Motion. Pages: Home, About, Services, Products & Solutions, Projects, Contact.
- Company facts live in `src/content/site.ts`; projects in `src/content/projects.ts`; services in `src/content/services.ts`.
- Open, still owed by the client: email provider settings, which phone number has WhatsApp, the Managing Director's portrait, the domain, social accounts, product brands to list, and whether to use the damaged-panel repair video.

## Brand Commitments

- Name: Real Power Backup Invention Limited ("Real Power"); formerly Solar Energy Integrated.
- Tagline: "Powering Homes, Empowering Businesses, Sustaining the Future."
- Philosophy: "Energy is everything, and everything is energy."
- Logo: green sun emblem with gear teeth, in `public/brand/`.
- Values: transparency, accountability, integrity, respect, excellence, commitment to quality.

## Evidence on Hand

- Company profile facts: founded 2007, 18+ years, 100+ systems delivered, COREN-certified Lead Design Engineer, CAC registration RC 7308976.
- Project record with real clients, scopes and roles in `src/content/projects.ts`.
- Real installation photographs in `public/images/` (enhanced copies of the client's originals).

Must not be fabricated or stretched:
- Installation photos are never attributed to a named project; the profile does not say which project each photo shows.
- Subcontractor and "Through CEA Professional Services" roles stay stated on those projects.
- The Asokoro private client stays unnamed until the client gives permission.
- No testimonials, ratings, client logos, certifications or figures beyond the profile.

## Product Principles

1. Prove, don't claim: every statement traces to the company profile or the client brief.
2. Serve the procurement officer and the homeowner in the same pass; neither should feel the site is for someone else.
3. Make contact effortless from any page and any device: form, WhatsApp and phone together.
4. Phone first: most visitors arrive on a phone over mobile data, so the site must stay light and readable there.
5. Honest roles: credit partners and subcontracting plainly.

## Accessibility & Inclusion

No product-specific standard was set. Working baseline: WCAG 2.2 AA, respect for reduced-motion preferences, and pages that stay usable on slow mobile connections.
