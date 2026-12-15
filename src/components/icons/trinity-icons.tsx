import React from "react";
import { TechStackItem } from "@/data/packaging";

interface IconProps {
  className?: string;
}

/**
 * Thin, single-weight charcoal line icons, no fills.
 * Aligned with Trinity Plas Tech Brand Guideline (Page 05).
 */
export function TechStackIcon({
  name,
  className = "w-7 h-7 text-trinity-charcoal",
}: {
  name: TechStackItem["iconName"];
  className?: string;
}) {
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (name) {
    case "film":
      return (
        <svg {...common}>
          <rect x="6" y="5" width="20" height="22" rx="2" />
          <path d="M10 9h12v14H10z" />
          <path d="M19 11l2 2M17 11l4 4" />
        </svg>
      );
    case "barrier":
      return (
        <svg {...common}>
          <polygon points="16,4 22,7.5 22,14.5 16,18 10,14.5 10,7.5" />
          <polygon points="10,14.5 16,18 16,25 10,28.5 4,25 4,18" />
          <polygon points="22,14.5 28,18 28,25 22,28.5 16,25 16,18" />
          <path d="M22 20v4M20 22h4" />
        </svg>
      );
    case "sealant":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="10.5" />
          <path d="M16 10.5c-2.5 3.2-4 5.5-4 7.7a4 4 0 0 0 8 0c0-2.2-1.5-4.5-4-7.7z" />
          <path d="M9 23L23 9" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <polygon points="16,5 27,10.5 16,16 5,10.5" />
          <polyline points="5,16 16,21.5 27,16" />
          <polyline points="5,21.5 16,27 27,21.5" />
        </svg>
      );
    case "bond":
      return (
        <svg {...common}>
          <rect x="8" y="4" width="16" height="24" rx="3" />
          <path d="M13 13a3 3 0 0 1 6 0v3a3 3 0 0 1-6 0" />
          <path d="M19 19a3 3 0 0 1-6 0v-3a3 3 0 0 1 6 0" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M16 4l10 4v7c0 6.5-4.2 11-10 13-5.8-2-10-6.5-10-13V8l10-4z" />
          <polyline points="11.5,16 14.5,19 20.5,13" />
        </svg>
      );
    case "ink":
      return (
        <svg {...common}>
          <rect x="11" y="4" width="10" height="4" rx="1" />
          <path d="M9 10h14v16a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V10z" />
          <path d="M12 15h8M12 20h8" />
        </svg>
      );
    case "esd":
      return (
        <svg {...common}>
          <rect x="7" y="4" width="18" height="24" rx="2" />
          <path d="M17 10l-4 6h4l-3 6" />
          <path d="M10 8h12" />
        </svg>
      );
    case "heavy":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="20" height="20" rx="2" />
          <path d="M6 12h20M11 26v-3M16 26v-3M21 26v-3" />
          <path d="M12 16l4 4 4-4" />
        </svg>
      );
    case "finish":
      return (
        <svg {...common}>
          <polygon points="16,7 27,13 16,19 5,13" />
          <polyline points="5,19 16,25 27,19" />
          <path d="M23 5v4M21 7h4" />
        </svg>
      );
    case "optimize":
    default:
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="9.5" />
          <circle cx="16" cy="16" r="5" />
          <path d="M16 4v2.5M16 25.5V28M4 16h2.5M25.5 16H28" />
          <path d="M16 13v6M13 16h6" />
        </svg>
      );
  }
}

export function CategoryIcon({ id, className = "w-7 h-7 text-trinity-charcoal" }: { id: string; className?: string }) {
  const common = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (id) {
    case "food-packaging":
      return (
        <svg {...common}>
          <path d="M7 8h18l1.5 18H5.5L7 8z" />
          <path d="M11 8V6a5 5 0 0 1 10 0v2" />
          <rect x="11" y="14" width="10" height="7" rx="1" />
        </svg>
      );
    case "liquid-packaging":
      return (
        <svg {...common}>
          <path d="M8 9h12l2 18H6L8 9z" />
          <path d="M17 9l3-4 2 1.5-2.5 3.5" />
          <path d="M14 14c-1.8 2.5-3 4.2-3 5.8a3 3 0 0 0 6 0c0-1.6-1.2-3.3-3-5.8z" />
        </svg>
      );
    case "personal-care-packaging":
      return (
        <svg {...common}>
          <path d="M13 5h6v4h-6z" />
          <path d="M10 11h12a3 3 0 0 1 3 3v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V14a3 3 0 0 1 3-3z" />
          <path d="M16 15v7M12.5 18.5h7" />
        </svg>
      );
    case "general-repack":
      return (
        <svg {...common}>
          <rect x="7" y="5" width="18" height="22" rx="2" />
          <rect x="12" y="8" width="8" height="2.5" rx="1" />
          <path d="M16 14c-2.5 2-3.5 4.5-2 7 1.5 1 3.5 1 4-1 .5-2-.5-4.5-2-6z" />
        </svg>
      );
    case "industrial-packaging":
      return (
        <svg {...common}>
          <rect x="7" y="5" width="18" height="22" rx="1.5" />
          <path d="M7 9h18M7 23h18" />
          <circle cx="16" cy="16" r="4" />
        </svg>
      );
    case "agro-chemical-packaging":
      return (
        <svg {...common}>
          <path d="M7 9h18v17a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9z" />
          <path d="M9 5h14l-1.5 4h-11L9 5z" />
          <path d="M16 13v9M16 16c2.5-2 4.5-1 4.5 1.5S18 20 16 19M16 16c-2.5-2-4.5-1-4.5 1.5S14 20 16 19" />
        </svg>
      );
    case "agarbatti-incense-packaging":
      return (
        <svg {...common}>
          <path d="M6 22L20 8l4 4L10 26l-4-4z" />
          <path d="M20 8l5-3M22 10l5-3M24 12l4-2.5" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="6" y="6" width="20" height="20" rx="2" strokeDasharray="3 2" />
          <path d="M12 16h8M16 12v8" />
        </svg>
      );
  }
}

export function FormatIcon({ id, className = "w-8 h-8 text-trinity-charcoal" }: IconProps & { id: string }) {
  const common = {
    viewBox: "0 0 36 36",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (id) {
    case "3-side-seal":
      return (
        <svg {...common}>
          <rect x="9" y="6" width="18" height="24" rx="1" />
          <path d="M12 9h12v18H12z" strokeDasharray="2 2" />
        </svg>
      );
    case "centre-seal":
      return (
        <svg {...common}>
          <rect x="9" y="6" width="18" height="24" rx="1" />
          <path d="M18 6v24M9 9h18M9 27h18" />
        </svg>
      );
    case "stand-up-zipper":
      return (
        <svg {...common}>
          <path d="M9 7h18l-1.5 22h-15L9 7z" />
          <path d="M10 12h16M12 29c2-3 10-3 12 0" />
        </svg>
      );
    case "spouted-stand-up":
      return (
        <svg {...common}>
          <path d="M10 9h11l5 5v15H10V9z" />
          <path d="M22 9l3-3 2 2-3 3" />
          <path d="M12 29c2-2.5 9-2.5 11 0" />
        </svg>
      );
    case "quad-seal":
      return (
        <svg {...common}>
          <path d="M10 9l3-3h10l3 3v20H10V9z" />
          <path d="M13 6v23M23 6v23" />
        </svg>
      );
    case "automated-roll-stock":
      return (
        <svg {...common}>
          <ellipse cx="14" cy="18" rx="6" ry="10" />
          <ellipse cx="14" cy="18" ry="2.5" />
          <path d="M14 8h10c3.3 0 6 4.5 6 10s-2.7 10-6 10H14" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="8" y="8" width="20" height="20" rx="2" />
        </svg>
      );
  }
}
