import type { Metadata } from "next";
import { PACKAGING_CATEGORIES } from "@/data/packaging";
import { SolutionsView } from "@/components/pages/solutions-view";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Packaging Solutions — Food, Liquid, Personal Care, Industrial & Agro",
  description:
    "Explore Trinity Plas Tech's 7 engineered flexible packaging solutions: Food, Liquid (3/5/7-layer), Personal Care (ARSR inks), General Repack, Industrial (ESD), Agro-Chemical, and Agarbatti.",
  alternates: {
    canonical: "/solutions",
  },
};

const solutionsSchema = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.trinityplastech.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Solutions",
        item: "https://www.trinityplastech.com/solutions",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Trinity Plas Tech Packaging Solutions",
    itemListElement: PACKAGING_CATEGORIES.map((cat, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        name: `${cat.titleLight} ${cat.titleBold}`,
        description: `${cat.subtitle} — ${cat.solution[0]}`,
        brand: { "@type": "Brand", name: "Trinity Plas Tech" },
      },
    })),
  },
];

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={solutionsSchema} />
      <SolutionsView />
    </>
  );
}
