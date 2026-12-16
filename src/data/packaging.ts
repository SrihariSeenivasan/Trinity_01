export interface TechStackItem {
  title: string;
  description: string;
  iconName:
    | "film"
    | "barrier"
    | "sealant"
    | "layers"
    | "bond"
    | "shield"
    | "ink"
    | "esd"
    | "heavy"
    | "finish"
    | "optimize";
}

export interface LaminateLayer {
  name: string;
  role: string;
  thickness: string;
  highlight: string;
}

export interface PackagingCategory {
  id: string;
  code: string;
  titleLight: string;
  titleBold: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  challenge: string[];
  solution: string[];
  techStack: TechStackItem[];
  layers: LaminateLayer[];
  recommendedFormats: string[];
  keyMetric: {
    label: string;
    value: string;
  };
}

export interface CustomFormatItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  applications: string;
}

export interface FunctionalAddOn {
  id: string;
  name: string;
  description: string;
}

export const BRAND_CONTACT = {
  company: "Trinity Plas Tech",
  tagline: "Custom Flexible Packaging, Built to Perform.",
  headline: "WE DON'T JUST PRINT. WE ENGINEER.",
  address: "4/1, 5/2, Puliambedu, Noombal Village, Chennai\u00A0-\u00A0600077, Tamil Nadu, India.",
  phones: ["+91 98848 25555", "+91 90947 99999"],
  email: "sales@trinityplastech.com",
  website: "www.trinityplastech.com",
};

export const BRAND_PROMISES = [
  {
    id: "thought-through",
    title: "Thought through",
    description: "Every structure is designed for a purpose.",
    detail:
      "We start with the physical, chemical, and logistics stresses your product faces—not a generic film spec.",
  },
  {
    id: "tested",
    title: "Tested",
    description: "Proven for drop, burst and seal performance where the product needs it.",
    detail:
      "Every laminate structure is validated for drop impact, burst resistance, seal integrity, and real-world climate swings.",
  },
  {
    id: "built-to-perform",
    title: "Built to perform",
    description: "Less risk. More reliability.",
    detail:
      "AI-driven production planning and IoT-enabled zero-defect batch tracking deliver consistent structures, batch after batch.",
  },
];

export const PACKAGING_CATEGORIES: PackagingCategory[] = [
  {
    id: "food-packaging",
    code: "04",
    titleLight: "FOOD",
    titleBold: "PACKAGING",
    subtitle: "Snacks, Masala, Staples, Coffee & Tea",
    image: "/assets/products/food_packaging.png",
    imageAlt: "Trinity Plas Tech Food Packaging pouches for Snacks, Staples, Masala, Coffee and Tea",
    challenge: [
      "In a competitive food category, packaging has to do two things. It must stand out on the shelf and keep the product as fresh as the day it was packed.",
      "Moisture can turn crisp textures soft, while exposure to oxygen gradually affects flavour and aroma. Without the right barrier structure, shelf life reduces and product quality drops.",
    ],
    solution: [
      "We engineer multi-layer barrier structures designed to protect from within while delivering a strong shelf presence.",
      "Using precision-controlled printing, we ensure consistent colours and sharp visuals across every batch, so your product not only stays fresh but also stands out.",
    ],
    techStack: [
      {
        title: "High-Gloss Barrier Film",
        description: "Optimised for high-definition print clarity and strong shelf visibility",
        iconName: "film",
      },
      {
        title: "Metalised High-Barrier Layers",
        description: "Blocks oxygen, moisture, and UV exposure, preventing oil oxidation and preserving freshness",
        iconName: "barrier",
      },
      {
        title: "Engineered Inner Layer",
        description:
          "Food grade, high clarity and impact resistant inner sealing layer engineered for easy sealing in high-speed FFS lines, ensuring consistent, failure-free seals.",
        iconName: "sealant",
      },
    ],
    layers: [
      {
        name: "Outer Print Layer",
        role: "High-definition reverse/surface print clarity & scuff resistance",
        thickness: "12 µm PET / BOPP",
        highlight: "Shelf Impact",
      },
      {
        name: "Metalised Barrier Core",
        role: "Blocks oxygen, moisture vapour, and UV light to prevent oil oxidation",
        thickness: "12 µm MET-PET",
        highlight: "OTR / WVTR Shield",
      },
      {
        name: "Engineered Sealant",
        role: "Food-grade impact-resistant inner layer tuned for high-speed FFS lines",
        thickness: "40–70 µm LDPE",
        highlight: "Zero-Leak Seal",
      },
    ],
    recommendedFormats: ["Stand-Up Pouch with Zipper", "Centre Seal (Pillow Pouch)", "Automated Roll Stock"],
    keyMetric: {
      label: "FFS Line Compatibility",
      value: "High-Speed Seal",
    },
  },
  {
    id: "liquid-packaging",
    code: "05",
    titleLight: "LIQUID",
    titleBold: "PACKAGING",
    subtitle: "Oil, Milk, Batter",
    image: "/assets/products/liquid_packaging.png",
    imageAlt: "Trinity Plas Tech Liquid Packaging pouches for Milk, Edible Oil, and Batter",
    challenge: [
      "Liquid packaging is unforgiving. A small leak in an oil pouch or a burst batter pack does not just affect one unit. It can damage entire cartons and impact retailer trust.",
      "Packaging needs to handle drop impact, pressure, and movement while maintaining complete seal integrity.",
    ],
    solution: [
      "We treat liquid packaging as a structural engineering challenge. Instead of using standard materials, we develop specific multi-layer structures tested for drop strength, burst resistance, and seal performance.",
      "Our packaging is designed to withstand real supply conditions, including handling stress and temperature changes.",
    ],
    techStack: [
      {
        title: "Single and Multi Layer Configuration",
        description:
          "Our printing lines can surface print on a three, five or a seven layer specially extruded film or reverse print on a print layer and then laminated with a barrier film.",
        iconName: "layers",
      },
      {
        title: "High Strength Lamination",
        description:
          "Specialised high-strength adhesive application that prevents layer separation under stress from oils and liquids.",
        iconName: "bond",
      },
      {
        title: "Specialised Sealant",
        description:
          "Our specialized LDPE blends have a high metallocene content, which is designed to absorb shock, withstand drop impact, and deliver consistent leak-proof sealing.",
        iconName: "sealant",
      },
    ],
    layers: [
      {
        name: "3 / 5 / 7-Layer Co-Extruded or Print Film",
        role: "Surface printed or reverse printed for oil & moisture resilience",
        thickness: "Multi-Layer Co-Ex",
        highlight: "Drop Tested",
      },
      {
        name: "High-Strength Lamination Bond",
        role: "Prevents delamination under continuous oil and liquid contact",
        thickness: "Solvent / Solventless",
        highlight: "Zero Delamination",
      },
      {
        name: "High-Metallocene LDPE Sealant",
        role: "Absorbs hydraulic shock and seals reliably even through product residue",
        thickness: "75–120 µm mLLDPE",
        highlight: "Burst Resistant",
      },
    ],
    recommendedFormats: ["Spouted Stand-Up Pouch", "3-Side Seal Pouch", "Automated Roll Stock"],
    keyMetric: {
      label: "Extrusion Architecture",
      value: "3 / 5 / 7-Layer",
    },
  },
  {
    id: "personal-care-packaging",
    code: "06",
    titleLight: "PERSONAL CARE",
    titleBold: "PACKAGING",
    subtitle: "Detergents, Soaps",
    image: "/assets/products/personal_care_packaging.png",
    imageAlt: "Trinity Plas Tech Personal Care Packaging pouches for Detergents and Soaps",
    challenge: [
      "Detergent and soap packaging undergoes more than just transportation. Active chemicals, fragrances, and surfactants can slowly break down standard laminates, leading to ink bleeding, bubbling, weakened seals, and layer separation.",
      "And when large bulk packs are stacked, moved, and stored across warehouses, the packaging needs to stay strong, stable, and shelf-ready throughout.",
    ],
    solution: [
      "We engineer packaging structures built specifically for chemical-heavy formulations. Using high-performance solvent-based lamination and chemical-resistant bonding systems, we ensure the layers stay intact even under heat, humidity, and demanding supply conditions.",
      "The result is packaging that looks sharp, seals reliably, and performs consistently from factory floor to retail shelf.",
    ],
    techStack: [
      {
        title: "High-Gloss Surface",
        description:
          "Scratch-resistant outer layer designed to maintain strong shelf appeal and prevent ink degradation during handling and chemical exposure.",
        iconName: "shield",
      },
      {
        title: "Specialised Ink",
        description:
          "We use ARSR inks, which are specifically designed to handle chemical exposure and they are highly resistant to colour degradation.",
        iconName: "ink",
      },
      {
        title: "Specialised Sealant",
        description:
          "Inner layer is designed to be tough and chemically resistant and support larger powder weights without stretching or seal failure during transport and stacking.",
        iconName: "sealant",
      },
    ],
    layers: [
      {
        name: "Scratch-Resistant High-Gloss Outer",
        role: "Maintains shelf appeal and resists abrasion in warehouse stacking",
        thickness: "12–15 µm PET",
        highlight: "Scuff Shield",
      },
      {
        name: "ARSR Chemical-Resistant Ink & Bond",
        role: "Alkali-resistant inks + solvent-based lamination prevent bleeding & bubbling",
        thickness: "ARSR + PU Bond",
        highlight: "Surfactant Safe",
      },
      {
        name: "Heavy-Load Chemical Sealant",
        role: "Supports bulk powder weights without necking, stretching, or seal creep",
        thickness: "60–110 µm LDPE",
        highlight: "Stack Stable",
      },
    ],
    recommendedFormats: ["Stand-Up Pouch with Zipper", "Quad Seal Pouch", "Centre Seal (Pillow Pouch)"],
    keyMetric: {
      label: "Ink & Bond System",
      value: "ARSR + Solvent PU",
    },
  },
  {
    id: "general-repack",
    code: "07",
    titleLight: "GENERAL",
    titleBold: "REPACK",
    subtitle: "Staples, Pulses & Rice",
    image: "/assets/products/general_repack_rice.png",
    imageAlt: "Trinity Plas Tech General Repack pouch for Rice, Pulses and Staples",
    challenge: [
      "When it comes to everyday staples, packaging cannot just look good. It has to survive the journey.",
      "For products like rice, pulses, sugar, and flour, the challenge is balancing visibility, strength, and cost-efficiency all at once. Sharp grain edges, heavy stacking, and constant handling can easily damage weak packaging, while poor clarity takes away consumer confidence at the shelf.",
    ],
    solution: [
      "We engineer packaging structures that balance clarity, strength, and machine efficiency without overcomplicating the material structure.",
      "Using optimised film combinations and precision-controlled production, we ensure smooth packing performance, reliable sealing, and packaging that holds up through storage, stacking, and transit.",
    ],
    techStack: [
      {
        title: "High-Gloss Clear Film",
        description: "High-transparency film designed to showcase product quality with strong shelf visibility",
        iconName: "film",
      },
      {
        title: "Specialised Sealant",
        description: "Puncture-resistant sealing layer engineered to handle sharp grain edges and heavy transport conditions",
        iconName: "sealant",
      },
      {
        title: "Optimised Film Structure",
        description: "Right-sized laminate design built for efficient machine runnability and cost-effective performance",
        iconName: "optimize",
      },
    ],
    layers: [
      {
        name: "High-Clarity Outer Film",
        role: "Crystal-clear product window with crisp brand graphics",
        thickness: "12 µm Clear PET / BOPP",
        highlight: "True Visibility",
      },
      {
        name: "Right-Sized Laminate Core",
        role: "Balanced stiffness for smooth high-speed vertical form-fill-seal runnability",
        thickness: "Optimised Gauge",
        highlight: "Cost-Engineered",
      },
      {
        name: "Puncture-Resistant Sealant",
        role: "Resists sharp rice & pulse edges under heavy pallet stacking",
        thickness: "50–90 µm LLDPE",
        highlight: "Grain-Edge Tough",
      },
    ],
    recommendedFormats: ["Centre Seal (Pillow Pouch)", "Quad Seal Pouch", "D-Cut Handle Bag"],
    keyMetric: {
      label: "Design Focus",
      value: "Clarity + Puncture",
    },
  },
  {
    id: "industrial-packaging",
    code: "08",
    titleLight: "INDUSTRIAL",
    titleBold: "PACKAGING",
    subtitle: "Auto Parts, Electronics",
    image: "/assets/products/industrial_packaging.png",
    imageAlt: "Trinity Plas Tech Industrial Packaging for Auto Parts and Electronics",
    challenge: [
      "Auto parts and electronic components often spend months in storage and transit, exposed to moisture, fluctuating temperatures, grease, and rough handling. Exposure to static and humidity can damage sensitive electronic components before they even reach installation.",
    ],
    solution: [
      "Our laminate structures are designed to withstand harsh and demanding industrial and transport conditions. For sensitive electronics, our barrier structures are designed to minimise moisture exposure and reduce electrostatic build-up throughout the supply chain.",
    ],
    techStack: [
      {
        title: "Specialised Bond",
        description:
          "Our lamination systems are engineered to resist exposure to industrial oils, lubricants, & grease without layer degradation.",
        iconName: "bond",
      },
      {
        title: "ESD Protection",
        description: "We can incorporate ESD resistant films which protect sensitive electronics from electro static discharge.",
        iconName: "esd",
      },
      {
        title: "Heavy Duty Sealant",
        description:
          "Heavy-duty sealant structure designed to resist punctures from sharp metal edges and high-load handling conditions.",
        iconName: "heavy",
      },
    ],
    layers: [
      {
        name: "Moisture & Grease Barrier Outer",
        role: "Protects components over months of storage and fluctuating climates",
        thickness: "Heavy PET / Nylon",
        highlight: "Long-Term Transit",
      },
      {
        name: "Oil-Resistant Bond + ESD Film",
        role: "Resists industrial lubricants while dissipating electrostatic discharge",
        thickness: "ESD + Industrial Bond",
        highlight: "Static Safe",
      },
      {
        name: "Heavy-Duty Puncture Sealant",
        role: "Withstands sharp machined metal edges and high-load handling",
        thickness: "80–125 µm LDPE",
        highlight: "Metal-Edge Tough",
      },
    ],
    recommendedFormats: ["3-Side Seal Pouch", "Stand-Up Pouch with Zipper", "Euro Hole Hang Pack"],
    keyMetric: {
      label: "Component Safety",
      value: "ESD + Oil Shield",
    },
  },
  {
    id: "agro-chemical-packaging",
    code: "09",
    titleLight: "AGRO-CHEMICAL",
    titleBold: "PACKAGING",
    subtitle: "Fertilizers, Pesticides, Seeds",
    image: "/assets/products/agro_chemical_packaging.png",
    imageAlt: "Trinity Plas Tech Agro-Chemical Packaging for Fertilizers, Pesticides, and Seeds",
    challenge: [
      "When packaging fails in agro-chemicals, it is not just product loss. It becomes a storage issue, a transport risk, and a performance problem.",
      "Fertilisers, pesticides, and chemical formulations can be harsh on standard packaging structures, gradually weakening layers, damaging seals, and increasing the chances of leakage during handling and transit.",
      "For seeds, the challenge is just as critical. Even slight moisture exposure can affect storage life and product quality long before they reach the field.",
    ],
    solution: [
      "We engineer durable multi-layer structures designed to handle aggressive chemical formulations while maintaining sealing strength and product stability across the supply chain.",
      "Using specialised bonding systems and high-barrier protective layers, we ensure the packaging performs reliably through storage, transport, stacking, and changing environmental conditions.",
    ],
    techStack: [
      {
        title: "Specialised Bond",
        description: "Chemical-resistant sealing structure engineered to withstand aggressive formulations without weakening over time.",
        iconName: "bond",
      },
      {
        title: "High-Barrier Protective Layer",
        description: "Designed to reduce moisture ingress and maintain product stability during storage and transit.",
        iconName: "barrier",
      },
      {
        title: "Heavy Duty Structure",
        description: "Heavy-duty laminate system built for reliable sealing, high-load durability, and rough handling conditions.",
        iconName: "heavy",
      },
    ],
    layers: [
      {
        name: "Heavy-Duty Outer Laminate",
        role: "Built for rough rural distribution, stacking, and outdoor weather exposure",
        thickness: "12–15 µm PET / BOPP",
        highlight: "Field Tough",
      },
      {
        name: "High-Barrier Moisture & Chemical Core",
        role: "Blocks humidity ingress for seeds and isolates aggressive pesticide actives",
        thickness: "Alu-Foil / MET-PET",
        highlight: "Zero Ingress",
      },
      {
        name: "Chemical-Resistant Heavy Sealant",
        role: "Maintains full weld strength against solvents, granules, and powders",
        thickness: "80–120 µm LDPE",
        highlight: "Leak-Proof Weld",
      },
    ],
    recommendedFormats: ["Quad Seal Pouch", "Centre Seal (Pillow Pouch)", "Stand-Up Pouch with Zipper"],
    keyMetric: {
      label: "Formulation Grade",
      value: "High-Load Chemical",
    },
  },
  {
    id: "agarbatti-incense-packaging",
    code: "10",
    titleLight: "AGARBATTI & INCENSE",
    titleBold: "PACKAGING",
    subtitle: "Agarbatti, Incense",
    image: "/assets/products/agarbatti_incense_packaging.png",
    imageAlt: "Trinity Plas Tech Agarbatti and Incense Packaging",
    challenge: [
      "The moment you think of agarbatti, you think of fragrance. That experience begins long before the product is opened.",
      "But strong fragrances and essential oils can slowly weaken ordinary packaging structures, leading to aroma loss, print damage, weakened seals, and reduced freshness over time.",
      "And in a category built on sensory experience, protecting that fragrance becomes everything.",
    ],
    solution: [
      "We engineer high-barrier packaging structures designed to lock in fragrance while maintaining strong sealing and structural stability throughout storage and transport.",
      "Using specialised lamination systems and precision-controlled printing, we ensure the packaging protects the product inside while delivering a premium shelf presence outside.",
    ],
    techStack: [
      {
        title: "Advanced Barrier Layer",
        description: "High-barrier structure designed to retain fragrance and reduce aroma loss during storage and transit.",
        iconName: "barrier",
      },
      {
        title: "Premium Finish Surface",
        description: "Matte, gloss, and many other speciality finish options designed to enhance shelf appeal and brand presentation.",
        iconName: "finish",
      },
      {
        title: "Specialised Bond",
        description: "Advanced bonding system engineered to withstand exposure to fragrance oils without layer breakdown or delamination.",
        iconName: "bond",
      },
    ],
    layers: [
      {
        name: "Premium Finish Outer Surface",
        role: "Matte, gloss, or tactile speciality finish for standout shelf presentation",
        thickness: "Matte / Gloss BOPP or PET",
        highlight: "Sensory Shelf Appeal",
      },
      {
        name: "Aroma-Lock Barrier + Oil-Proof Bond",
        role: "Traps volatile essential oils and prevents fragrance migration or delamination",
        thickness: "MET-PET + Special Bond",
        highlight: "Fragrance Lock",
      },
      {
        name: "Precision Inner Sealant",
        role: "Clean, tight seals that keep incense sticks dry and aromatic",
        thickness: "30–50 µm CPP / LDPE",
        highlight: "Moisture Guard",
      },
    ],
    recommendedFormats: ["3-Side Seal Pouch", "Centre Seal (Pillow Pouch)", "Automated Roll Stock"],
    keyMetric: {
      label: "Aroma Retention",
      value: "Essential-Oil Safe",
    },
  },
];

export const CUSTOM_FORMATS: CustomFormatItem[] = [
  {
    id: "3-side-seal",
    name: "3-Side Seal Pouch",
    subtitle: "Compact & Flat-Lay",
    description: "Sealed on three sides with one open end for filling. Ideal for single-serve sachets, liquids, and flat industrial parts.",
    applications: "Liquids, Spices, Auto Parts, Agarbatti",
  },
  {
    id: "centre-seal",
    name: "Centre Seal (Pillow Pouch)",
    subtitle: "High-Speed FFS Ready",
    description: "Classic back-seam pillow construction engineered for rapid vertical form-fill-seal lines and cost-efficient distribution.",
    applications: "Snacks, Rice, Pulses, Agro-Chemicals",
  },
  {
    id: "stand-up-zipper",
    name: "Stand-Up Pouch with Zipper",
    subtitle: "Resealable Shelf Presence",
    description: "Bottom gusset for upright retail display paired with press-to-close zipper convenience for multi-use freshness.",
    applications: "Snacks, Masala, Coffee & Tea, Detergents",
  },
  {
    id: "spouted-stand-up",
    name: "Spouted Stand-Up Pouch",
    subtitle: "Controlled Pour & Drop-Safe",
    description: "Reinforced spout fitment with high-metallocene sealant layers built to absorb drop impact without leakage.",
    applications: "Edible Oil, Milk, Batter, Liquid Detergents",
  },
  {
    id: "quad-seal",
    name: "Quad Seal Pouch",
    subtitle: "Heavy-Load Box Profile",
    description: "Four vertical corner seals create a rigid, brick-like silhouette that resists bulging and stacks cleanly on pallets.",
    applications: "Bulk Staples, Fertilizers, Detergents, Coffee",
  },
  {
    id: "automated-roll-stock",
    name: "Automated Roll Stock",
    subtitle: "Precision-Tensioned Reels",
    description: "Multi-layer laminated film supplied on custom-core reels, calibrated for zero-drift registration on high-speed FFS lines.",
    applications: "High-Volume Food, Incense, Repack",
  },
];

export const FUNCTIONAL_ADDONS: FunctionalAddOn[] = [
  {
    id: "tear-notches",
    name: "Tear Notches",
    description: "Laser or mechanical V-notches for clean, tool-free opening without damaging the inner barrier.",
  },
  {
    id: "euro-holes",
    name: "Euro Holes & Round Punches",
    description: "Reinforced hanging die-cuts engineered for retail pegboard display without tearing under pack weight.",
  },
  {
    id: "d-cut-handles",
    name: "D-Cut Handles",
    description: "Ergonomic die-cut carry handles reinforced for 2 kg–10 kg staple, detergent, and agro-chemical packs.",
  },
  {
    id: "degassing-valves",
    name: "One-Way Degassing Valves",
    description: "Precision-welded pressure relief valves that vent CO₂ from roasted coffee while blocking oxygen ingress.",
  },
];
