# Real Power Backup Invention Limited — Corporate Website

Corporate website for **Real Power Backup Invention Limited** (RC 7308976), a solar power, power backup and electrical engineering company based in Abuja, Nigeria.

- **Pages:** Home, About Us, Services, Products & Solutions, Projects, Contact / Request a Quote, plus a 404 page
- **Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Motion, Lucide icons, Zod
- **Hosting target:** Vercel

---

## 1. Running locally

Requires Node.js 20.9 or newer (22 LTS recommended).

```bash
npm install
cp .env.example .env.local   # then fill in values (see section 3)
npm run dev                  # http://localhost:3000
```

Other scripts:

| Command | Purpose |
| --- | --- |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check only |

---

## 2. Project structure

```
src/
  app/                    Routes (one folder per page), sitemap, robots, icons
    api/enquiry/route.ts  Quote-form endpoint (validation, rate limit, email)
  components/
    layout/               Header (with mobile menu), Footer, Logo, WhatsApp button
    sections/             Page sections (home/*, about/*, PageHero, CtaBand)
    projects/             Project record, gallery, lightbox, filter control
    forms/                Enquiry form
    motion/               Motion provider, Reveal / MaskReveal, Counter
    ui/                   Buttons, eyebrow labels, icon map, WhatsApp glyph
  content/                ALL company content — edit text here, not in components
    site.ts               Company details, phone numbers, address, navigation
    services.ts           Service categories and homepage services
    products.ts           Equipment categories
    projects.ts           Project record (from the company profile) and sectors
    gallery.ts            Installation photographs, titles and alt text
  lib/                    Enquiry schema, email delivery, SEO helpers
public/
  brand/                  logo.png (official logo, transparent background), monogram.png
  images/work/            Enhanced installation photographs used on the site
  og.jpg                  Social-sharing image
scripts/
  prepare-images.py       Photo enhancement pipeline (originals are never modified)
  prepare-logo.py         Logo background removal and icon extraction
```

### Editing content

- **Company details** (phones, email, address, WhatsApp): `src/content/site.ts`
- **Add a project:** add an entry to `projects` in `src/content/projects.ts`. Set `role` when the work was done through another firm or as a subcontractor.
- **Add a photograph:**
  1. Put the original in `../images/`.
  2. Add a line to `PLAN` in `scripts/prepare-images.py` and run `python scripts/prepare-images.py ../images public/images/work`.
  3. Register the photo in `src/content/gallery.ts` with a descriptive `alt` text.
- **Managing Director portrait:** add an `<Image>` of the photograph to the leadership card in `src/app/about/page.tsx` (the spot is marked with a comment).

---

## 3. Environment variables

All variables are listed in `.env.example`. Never commit `.env.local`.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | After domain purchase | Full production URL, e.g. `https://www.example.ng`. Used for canonical URLs, sitemap, robots and social cards. If unset on Vercel, the Vercel production URL is used. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | WhatsApp number, digits only in international format. Default `2348036812193` (0803 681 2193). |
| `ENQUIRY_TO_EMAIL` | No | Inbox that receives enquiries. Default `realpowerlimited7@gmail.com`. |
| `RESEND_API_KEY` | One provider needed | Resend API key (option A). |
| `ENQUIRY_FROM_EMAIL` | With Resend | Sender address on a domain verified in Resend, e.g. `Real Power Website <website@yourdomain.ng>`. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | One provider needed | SMTP settings (option B). Used only when `RESEND_API_KEY` is empty. |

### How the quote form delivers enquiries

`POST /api/enquiry` validates every field on the server (Zod), rejects bots with a hidden honeypot field, and limits each connection to 5 enquiries per 10 minutes. It then sends the enquiry by email with the visitor's address as *Reply-To*, so staff can reply directly.

| Situation | Behaviour |
| --- | --- |
| `RESEND_API_KEY` set | Sends through Resend |
| `SMTP_HOST` set | Sends through SMTP |
| Development, no provider | Writes the enquiry to `.data/enquiries.log` and the console; the form shows a "development mode" note |
| **Production, no provider** | Returns an error and shows the visitor the phone number, email and WhatsApp link. **It never pretends to succeed.** |

**Option B (works today, no domain needed): Gmail SMTP with an App Password**

1. Sign in to the company Google account (realpowerlimited7@gmail.com) and turn on **2-Step Verification**.
2. Open <https://myaccount.google.com/apppasswords> and create an app password named "Website".
3. Set the following variables:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=realpowerlimited7@gmail.com
   SMTP_PASS=<the 16-character app password>
   ```

**Option A (recommended once the domain exists): Resend**

1. Create an account at <https://resend.com>.
2. Add and verify the domain by adding the DNS records Resend shows.
3. Create an API key and set `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL=Real Power Website <website@yourdomain>`.

After configuring either option, send a test enquiry from the live Contact page and confirm it arrives.

---

## 4. Deploying to Vercel

1. Push this `website` folder to a Git repository (GitHub, GitLab or Bitbucket).
2. In Vercel: **Add New → Project** and import the repository. If the repository root is the parent folder, set **Root Directory** to `website`. The framework preset is detected as Next.js; keep the default build settings.
3. Under **Settings → Environment Variables**, add the variables from section 3 for the *Production* environment (and *Preview* if wanted).
4. Deploy. The site is then live at `https://<project>.vercel.app`.
5. Submit a test enquiry on the live site.

---

## 5. Connecting the domain (once purchased)

1. In Vercel go to **Project → Settings → Domains** and add both `yourdomain.ng` and `www.yourdomain.ng`. Choose which one is primary; the other redirects to it.
2. At the domain registrar (for `.ng` / `.com.ng` domains this is the accredited registrar you bought from), set the DNS records Vercel shows. Typically:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

   Always use the exact values Vercel displays, as they can change. Alternatively, point the domain's nameservers to Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`).
3. Wait for DNS to propagate (minutes to 48 hours). Vercel issues the HTTPS certificate automatically.
4. Set `NEXT_PUBLIC_SITE_URL=https://www.yourdomain.ng` (or the apex domain if that is primary) in Vercel and **redeploy**. This updates canonical URLs, the sitemap, robots.txt, structured data and social cards.
5. Optionally:
   - Verify the domain in Resend and switch the form to Option A.
   - Add the site to Google Search Console and submit `https://yourdomain/sitemap.xml`.
   - Create a Google Business Profile for the Wuye office.
6. **Business email:** if you want addresses like `info@yourdomain.ng`, set up email hosting (Google Workspace, Zoho Mail and others) and add its MX records at the registrar. Website hosting does not include email.

---

## 6. SEO and accessibility notes

- Every page has its own title, meta description, canonical URL and Open Graph/Twitter cards.
- `LocalBusiness` structured data (company name, address, phones, email, founding year) is in the root layout.
- `/sitemap.xml` and `/robots.txt` are generated automatically from `NEXT_PUBLIC_SITE_URL`.
- Accessibility:
  - Semantic landmarks, a skip link and one `h1` per page.
  - Visible focus rings and labelled form fields, with errors announced and linked to their field.
  - Keyboard-operable lightbox and menu.
  - Under `prefers-reduced-motion`, animations are reduced and all content stays visible.

## 7. Photographs

- Originals supplied by the company are untouched in `../images/`. The website uses enhanced copies in `public/images/work/`. The enhancement is gentle levels, white balance, contrast and sharpening.
- One photograph carried a camera geotag/timestamp overlay. It was cropped above the overlay, which sat only on plain roof sheeting, so the whole installation is kept.
- No camera-brand watermarks were found in the supplied set.
- Equipment manufacturers' own logos (on inverters and batteries) are part of the installations and were left as they are.
