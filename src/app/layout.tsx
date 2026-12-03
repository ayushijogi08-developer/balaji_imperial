import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import GlobalFloatingWidgets from "@/components/GlobalFloatingWidgets";
import MobileQuickBar from "@/components/MobileQuickBar";
import ScrollToTop from "@/components/ScrollToTop";
import EnquiryModal from "@/components/EnquiryModal";
import { EnquiryProvider } from "@/components/EnquiryContext";
import { site } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-cad",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://balaji-imperial.sample.com"),
  title: {
    default: `${site.companyName} | ${site.tagline} • ${site.state}`,
    template: `%s | ${site.companyName}`,
  },
  description: `${site.companyName} — ${site.subTagline}. Luxury residences, flats and architectural apartments in ${site.officeAddress.city}, ${site.state}. MahaRERA: ${site.reraNumber}.`,
  keywords: [
    site.companyName,
    `${site.companyName} flats`,
    `${site.companyName} ${site.officeAddress.city}`,
    `flats in ${site.officeAddress.city}`,
    `luxury apartments ${site.state}`,
    "architectural residences Maharashtra",
    "MahaRERA certified builders Nanded",
    "2 BHK 3 BHK flats Nanded",
  ],
  authors: [{ name: `${site.companyName} Architects & Builders` }],
  creator: site.companyName,
  openGraph: {
    title: `${site.companyName} | ${site.tagline}`,
    description: `${site.companyName} — ${site.subTagline}. Luxury apartments in ${site.officeAddress.city}, ${site.state}.`,
    siteName: site.companyName,
    locale: "en_IN",
    type: "website",
    url: "https://balaji-imperial.sample.com",
    images: [
      {
        url: "/images/projects/imperial-heights/hero.jpg",
        width: 1200,
        height: 630,
        alt: `${site.companyName} Architectural Residences`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.companyName} | ${site.tagline}`,
    description: `${site.companyName} — ${site.subTagline}`,
    images: ["/images/projects/imperial-heights/hero.jpg"],
  },
  alternates: {
    canonical: "https://balaji-imperial.sample.com",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["RealEstateAgent", "GeneralContractor"],
  "@id": "https://balaji-imperial.sample.com/#organization",
  name: site.companyName,
  alternateName: "Balaji Imperial Builders & Architects",
  description: `${site.tagline} — ${site.subTagline}. Premier builders and craftsmen of flats and apartments in Nanded, Maharashtra.`,
  url: "https://balaji-imperial.sample.com",
  logo: "https://balaji-imperial.sample.com/images/projects/imperial-heights/hero.jpg",
  telephone: site.phone,
  email: site.email,
  priceRange: "₹₹₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Cheque, Bank Transfer, Home Loan",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.officeAddress.fullAddress,
    addressLocality: site.officeAddress.city,
    addressRegion: site.officeAddress.state,
    postalCode: site.officeAddress.pincode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.1383,
    longitude: 77.321,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "18:30",
    },
  ],
  founder: {
    "@type": "Person",
    name: site.founder.name,
    jobTitle: site.founder.title,
  },
  sameAs: [
    site.socialLinks.instagram,
    site.socialLinks.facebook,
    site.socialLinks.youtube,
    site.socialLinks.linkedin,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F3EEE4] text-[#0A1628] antialiased selection:bg-[#B8924A] selection:text-[#0A1628] relative"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <LenisProvider>
          <EnquiryProvider>
            <ScrollToTop />
            <CustomCursor />
            <ScrollProgress />
            <Navbar />
            <main>{children}</main>
            <GlobalFloatingWidgets />
            <MobileQuickBar />
            <EnquiryModal />
          </EnquiryProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
