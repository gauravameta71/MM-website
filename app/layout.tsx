import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://morynnetwork.com"),
  title: {
    default: "Moryn Network — Technical delivery, under your brand",
    template: "%s | Moryn Network",
  },
  description:
    "Software development, data reporting and automation for agencies, consultancies and businesses. A technical delivery partner, with white-label delivery available.",
  icons: { icon: "/brand-icon.png" },
  openGraph: {
    title: "Moryn Network — Your technical delivery partner",
    description:
      "Software. Data. Automation. Delivered with clarity, ownership and care.",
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
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
