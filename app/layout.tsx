import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { PageTransition } from "@/components/PageTransition";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { WebsiteAnalytics } from "@/components/WebsiteAnalytics";
import { site } from "@/lib/site";
import "./globals.css";
import "./calvrenis.css";
import "./moryn-adaptations.css";
import "./feedback.css";
import "./editorial-motion.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://morynnetwork.com"),
  title: {
    default: "Moryn Network — Technical delivery for consultancies",
    template: "%s | Moryn Network",
  },
  description:
    "Technical delivery for project-based consultancies. Business applications, reporting and automation for your operations or clients, direct or under your brand.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/brand-icon.png" },
  openGraph: {
    title: "Moryn Network — Your technical delivery partner",
    description:
      "Business applications, reporting and automation for project-based consultancies. Direct and white-label technical delivery.",
    type: "website",
    url: "/",
    images: ["/social-card.png"],
  },
  twitter: { card: "summary_large_image", images: ["/social-card.png"] },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <StructuredData data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": `${site.domain}/#organization`, name: site.name, legalName: site.legalName, url: site.domain, email: site.email, logo: `${site.domain}/brand-icon.png`, description: "Technical delivery for project-based consultancies through business applications, data reporting and automation." },
            { "@type": "WebSite", "@id": `${site.domain}/#website`, url: site.domain, name: site.name, publisher: { "@id": `${site.domain}/#organization` }, inLanguage: "en" },
          ],
        }} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <PageTransition><main id="main" className="calvrenis-design">{children}</main>
        <div className="calvrenis-design"><Footer /></div></PageTransition>
        <WebsiteAnalytics />
      </body>
    </html>
  );
}
