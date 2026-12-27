import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import StructuredData from "@/components/StructuredData";
import Analytics from "@/components/Analytics";
import UtmCapture from "@/components/UtmCapture";
import { SITE_URL } from "@/content/site";

const body = localFont({
  src: "../public/fonts/Inter-Variable.ttf",
  variable: "--font-body-src",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#0B1E3C", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tandem Learner | Cambridge & Edexcel Online Tutor",
  description:
    "Live 1:1 online Cambridge and Edexcel tutoring for O Level, IGCSE, A Level and IAL. Your first class is free.",
  openGraph: { siteName: "Tandem Learner", type: "website", locale: "en" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  verification: {
    google: "1rnftlxNeddtg0hl6rX5rKW95GqqklpIUcWIFqPYwcE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${body.variable}`}
      style={
        {
          "--font-body-src": body.style.fontFamily,
        } as React.CSSProperties
      }
    >
      <body className="antialiased">
        <StructuredData />
        <Analytics />
        <UtmCapture />
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
