import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Head from 'next/head';
import Footer from "./component/Footer";
import { Analytics } from "@vercel/analytics/react"
import Navbar from "./component/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MORYN NETWORK",
  description: "An Outsourcing service providers.",
  icons: {
    icon: '/assets/Moryn.png'
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <link rel="icon" href="/assets/mm.png" />
      </Head>
      <body className={inter.className}>
        <Analytics/>
        <Navbar/>
        {children}
        <Footer/>
        </body>
        
    </html>
  );
}