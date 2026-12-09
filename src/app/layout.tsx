import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Montserrat } from "next/font/google";

import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { company, siteUrl } from "@/content/site";
import { localBusinessJsonLd } from "@/lib/seo";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: `Solar & Power Backup Engineering in Abuja | ${company.legalName}`,
    template: "%s | Real Power",
  },
  description:
    "Solar installation, inverter and UPS backup systems, batteries and electrical engineering in Abuja and across Nigeria. Established 2007, over 100 systems designed, installed and maintained.",
  applicationName: company.legalName,
  keywords: [
    "solar installation Abuja",
    "solar energy company Nigeria",
    "inverter installation Abuja",
    "commercial solar solutions",
    "residential solar installation",
    "solar power systems Nigeria",
    "renewable energy engineering Nigeria",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: company.legalName,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: company.legalName }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  formatDetection: { telephone: true, email: true, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0a4527",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${dmSans.variable} ${montserrat.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh">
        <noscript>
          <style>{`[style*="opacity:0"],[style*="translateY"],[style*="clip-path"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <ScrollToTop />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
          <MobileActionBar />
        </MotionProvider>
      </body>
    </html>
  );
}
