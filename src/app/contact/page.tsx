import type { Metadata } from "next";
import { BRAND_CONTACT } from "@/data/packaging";
import { ContactView, ContactFaqItem } from "@/components/pages/contact-view";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Contact Us & Free Engineering Consultation",
  description:
    "Contact Trinity Plas Tech in Chennai (Puliambedu, Noombal Village) for custom flexible packaging consultations, sample trials, and barrier engineering.",
  alternates: {
    canonical: "/contact",
  },
};

const FAQS: ContactFaqItem[] = [
  {
    question: "How does Trinity Plas Tech prevent seal failures in liquid and oil pouches?",
    answer:
      "We use specialized LDPE sealant blends with high metallocene content to absorb hydraulic shock and withstand drop impact, paired with high-strength lamination adhesives that prevent layer separation under oil stress.",
  },
  {
    question: "Can you supply both pre-formed pouches and automated roll stock?",
    answer:
      "Yes. Our Format Stack includes 3-Side Seal Pouches, Centre Seal (Pillow) Pouches, Stand-Up Pouches with Zipper, Spouted Stand-Up Pouches, Quad Seal Pouches, and precision-tensioned Automated Roll Stock.",
  },
  {
    question: "How do you protect chemical-heavy detergents and agro-chemicals?",
    answer:
      "We combine scratch-resistant outer films, ARSR chemical-resistant inks, high-performance solvent-based lamination, and tough chemically resistant inner sealants that prevent ink bleeding, bubbling, or delamination.",
  },
];

const contactSchema = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.trinityplastech.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact",
        item: "https://www.trinityplastech.com/contact",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND_CONTACT.company,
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
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema} />
      <ContactView faqs={FAQS} />
    </>
  );
}
