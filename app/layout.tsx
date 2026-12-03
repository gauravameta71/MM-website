import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
import "./calvrenis.css";
import "./moryn-adaptations.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://morynnetwork.com"),
  title: {
    default: "Moryn Network — Technical outsourcing for consultancies",
    template: "%s | Moryn Network",
  },
  description:
    "Technical outsourcing for project-based consultancies. Business applications, reporting and automation for your operations or your clients, with direct and white-label delivery.",
  icons: { icon: "/brand-icon.png" },
  openGraph: {
    title: "Moryn Network — Your technical delivery partner",
    description:
      "Business applications, reporting and automation for project-based consultancies. Direct and white-label technical delivery.",
    type: "website",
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
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="calvrenis-design">{children}</main>
        <div className="calvrenis-design"><Footer /></div>
      </body>
    </html>
  );
}
