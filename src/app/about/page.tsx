import type { Metadata } from "next";
import { AboutView } from "@/components/pages/about-view";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "About Us & Smart Factory",
  description:
    "Discover Trinity Plas Tech's Smart Factory in Chennai: AI-driven planning, IoT zero-defect batch tracking, and custom flexible packaging engineered for drop, burst, and seal performance.",
  alternates: {
    canonical: "/about",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.trinityplastech.com/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: "https://www.trinityplastech.com/about",
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <AboutView />
    </>
  );
}
