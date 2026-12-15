import type { Metadata } from "next";
import { CustomPackagingView } from "@/components/pages/custom-packaging-view";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Custom Packaging Formats & Functional Add-Ons",
  description:
    "Configure custom flexible packaging formats: 3-Side Seal, Centre Seal Pillow Pouch, Stand-Up Zipper, Spouted Pouch, Quad Seal, Automated Roll Stock, plus Tear Notches, Euro Holes, D-Cut Handles, and Degassing Valves.",
  alternates: {
    canonical: "/custom-packaging",
  },
};

const customSchema = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.trinityplastech.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Custom Packaging",
        item: "https://www.trinityplastech.com/custom-packaging",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Custom Flexible Packaging Engineering",
    provider: { "@type": "Organization", name: "Trinity Plas Tech" },
    description:
      "Bespoke 3-side seal, pillow, stand-up zipper, spouted, quad seal pouches and automated roll stock with functional add-ons.",
  },
];

export default function CustomPackagingPage() {
  return (
    <>
      <JsonLd data={customSchema} />
      <CustomPackagingView />
    </>
  );
}
