import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import SiteConnectivity from "@/components/SiteConnectivity";
import { getHomepageSettings } from "@/lib/articleRepository";
import { defaultHomepageSettings } from "@/types/newsroom";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const metadataBase = new URL(
  process.env.NEXT_PUBLIC_SITE_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://kau-high-news.vercel.app"),
);

export async function generateMetadata(): Promise<Metadata> {
  let siteFavicon = "/khpes-logo.png";
  try {
    const settings = await getHomepageSettings();
    siteFavicon = settings.siteFavicon || siteFavicon;
  } catch (error) {
    console.error("Unable to load site favicon from Sanity.", error);
  }

  return {
    title: "KHPES News",
    description: "Student journalism from Kaʻū High and Pāhala Elementary.",
    metadataBase,
    openGraph: {
      type: "website",
      siteName: "KHPES News",
      title: "KHPES News",
      description: "Student journalism from Kaʻū High and Pāhala Elementary.",
    },
    icons: {
      icon: siteFavicon,
      apple: siteFavicon,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let siteLogo = defaultHomepageSettings.siteLogo;
  let siteLogoAlt = defaultHomepageSettings.siteLogoAlt;
  try {
    const settings = await getHomepageSettings();
    siteLogo = settings.siteLogo;
    siteLogoAlt = settings.siteLogoAlt;
  } catch (error) {
    console.error("Unable to load site logo from Sanity.", error);
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex min-h-screen flex-col">
        <PageTransition logo={siteLogo} logoAlt={siteLogoAlt} />
        <Navbar logo={siteLogo} logoAlt={siteLogoAlt} />
        <SiteConnectivity />
        {children}
        <Footer />
      </body>
    </html>
  );
}
