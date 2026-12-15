import type { Metadata } from "next";
import "./globals.css";
import { GlobalModalsProvider } from "@/components/modals/global-modals-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd } from "@/components/seo/json-ld";
import { BRAND_CONTACT } from "@/data/packaging";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.trinityplastech.com"),
  title: {
    default: "Trinity Plas Tech | Custom Flexible Packaging, Built to Perform",
    template: "%s | Trinity Plas Tech",
  },
  description:
    "We don't just print. We engineer. Custom multi-layer flexible packaging systems in Chennai built for drop strength, burst resistance, and high-speed FFS seal integrity.",
  keywords: [
    "custom flexible packaging",
    "Trinity Plas Tech",
    "Chennai packaging manufacturer",
    "multi-layer barrier pouches",
    "liquid packaging film",
    "stand up pouch with zipper",
    "automated roll stock",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Trinity Plas Tech",
    title: "Trinity Plas Tech | Custom Flexible Packaging, Built to Perform",
    description:
      "AI-driven planning and IoT-enabled zero-defect flexible packaging engineered for real-world transport, storage, and climate conditions.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND_CONTACT.company,
  url: "https://www.trinityplastech.com/roto",
  logo: "https://www.trinityplastech.com/assets/logo-light.png",
  email: BRAND_CONTACT.email,
  telephone: "+91-98848-25555",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4/1, 5/2, Puliambedu, Noombal Village",
    addressLocality: "Chennai",
    postalCode: "600077",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800&family=Source+Sans+3:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-trinity-charcoal antialiased selection:bg-trinity-red selection:text-white">
        <JsonLd data={organizationSchema} />
        <GlobalModalsProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </GlobalModalsProvider>
      </body>
    </html>
  );
}
