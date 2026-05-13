import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { PageTransition } from "@/components/providers/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Loader } from "@/components/layout/Loader";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffd60a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — UK Private Hire Car Rental`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "private hire rental",
    "taxi car rental UK",
    "PCO car rental",
    "Uber car rental",
    "Prius rental",
    "weekly car rental driver",
    "Rochdale taxi rental",
  ],
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — UK Private Hire Car Rental`,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — UK Private Hire Car Rental`,
    description: site.description,
    images: [site.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${anton.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">
        <LocalBusinessJsonLd />
        <SmoothScrollProvider>
          <Loader />
          <Navbar />
          <PageTransition>
            <main className="relative min-h-screen">{children}</main>
          </PageTransition>
          <Footer />
          <FloatingContact />
          <CookieBanner />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
