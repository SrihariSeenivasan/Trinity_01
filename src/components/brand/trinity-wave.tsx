"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface TrinityWaveProps {
  className?: string;
  variant?: "hero" | "footer";
}

/**
 * Signature orange-to-red multi-line parametric wave graphic.
 * Brand Guideline (Page 05): "Orange-to-red line wave, on charcoal only.
 * Use on covers and back pages; keep text and logo clear of it."
 */
export function TrinityWave({ className = "", variant = "hero" }: TrinityWaveProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const paths = svg.querySelectorAll(".wave-ribbon-line");
      gsap.fromTo(
        paths,
        { opacity: 0, y: 12 },
        {
          opacity: 0.78,
          y: 0,
          duration: 1.1,
          stagger: 0.014,
          ease: "power3.out",
        }
      );

      gsap.to(paths, {
        y: (i) => Math.sin(i * 0.25) * 6,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          each: 0.03,
          from: "center",
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  const lineCount = 28;
  const lines = Array.from({ length: lineCount }, (_, idx) => {
    const t = idx / (lineCount - 1);
    const offset = idx * 3.4;

    if (variant === "footer") {
      const d = `M -40 ${180 + offset * 0.65} C 260 ${60 + offset}, 520 ${280 - offset * 0.5}, 860 ${120 + offset * 0.8} S 1280 ${40 + offset * 0.6}, 1520 ${150 + offset * 0.4}`;
      return { d, t };
    }

    // Sweep low beneath the center watermark/product and rise cleanly along the far-right edge
    const d = `M -60 ${490 - offset * 0.85} C 240 ${430 - offset * 0.75}, 480 ${585 - offset * 0.6}, 760 ${560 - offset * 0.55} C 1020 ${540 - offset * 0.6}, 1240 ${460 - offset * 0.85}, 1480 ${220 - offset * 0.75} L 1600 ${120 - offset * 0.6}`;
    return { d, t };
  });

  return (
    <svg
      ref={svgRef}
      viewBox={variant === "footer" ? "0 0 1440 280" : "0 0 1440 620"}
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`trinityWaveGrad-${variant}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59121" />
          <stop offset="52%" stopColor="#EF5B24" />
          <stop offset="100%" stopColor="#EA2427" />
        </linearGradient>
      </defs>
      {lines.map((line, i) => (
        <path
          key={i}
          d={line.d}
          stroke={`url(#trinityWaveGrad-${variant})`}
          strokeWidth={1.15}
          strokeOpacity={0.55 + line.t * 0.35}
          className="wave-ribbon-line"
        />
      ))}
    </svg>
  );
}
