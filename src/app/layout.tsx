import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/common/FloatingWidgets";
import { BookingModalProvider } from "@/components/common/BookingModalProvider";
import { JsonLd } from "@/components/common/JsonLd";
import { RESORT_INFO } from "@/data/resort";
import { buildResortSchema, buildWebSiteSchema } from "@/lib/seo/schema";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(RESORT_INFO.domain),
  title: {
    default: "Annapurna Resort by PML | Coastal Resort Near Puri Golden Beach",
    template: "%s | Annapurna Resort by PML",
  },
  description:
    "Stay at Annapurna Resort by PML in Baliapanda, Puri, Odisha—just steps from Puri Golden Beach and ~2 km from Sri Jagannath Temple. Comfortable rooms and 24-hour front desk.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: RESORT_INFO.domain,
    siteName: RESORT_INFO.name,
    title: "Annapurna Resort by PML | Coastal Resort in Puri, Odisha",
    description:
      "Warm hospitality and peaceful coastal stays steps from Puri Sea Beach and minutes from Sri Jagannath Temple.",
    images: [
      {
        url: "/images/hero/anupurna-facade-desktop.webp",
        width: 1920,
        height: 1080,
        alt: "Symmetrical exterior facade and entrance of Annapurna Resort by PML in Puri, Odisha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Annapurna Resort by PML | Coastal Resort in Puri, Odisha",
    description:
      "Warm hospitality and peaceful coastal stays steps from Puri Sea Beach and ~2 km from Sri Jagannath Temple.",
    images: ["/images/hero/anupurna-facade-desktop.webp"],
  },
  verification: {
    google: "IO8UM7vRfbZ0U8HSZlBMxb3MbjMG2GtoHrchTHaFO3I",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const resortSchema = buildResortSchema();
  const websiteSchema = buildWebSiteSchema();

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MDMTW9ZF"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <JsonLd data={[resortSchema, websiteSchema]} />
        <BookingModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWidgets />
        </BookingModalProvider>
      </body>
    </html>
  );
}
