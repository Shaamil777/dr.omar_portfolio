"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { CompanyData } from "@/constants/companies";

const COLS = 14;
const ROWS = 13;

// Determines how likely an edge cell is to be visible (0 = never, 1 = always)
function getEdgeWeight(row: number, col: number): number {
  const distFromTop = row;
  const distFromBottom = ROWS - 1 - row;
  const distFromLeft = col;
  const distFromRight = COLS - 1 - col;
  const minDist = Math.min(distFromTop, distFromBottom, distFromLeft, distFromRight);

  if (minDist >= 2) return 1;     // Core — always visible
  if (minDist === 1) return 0.85; // Inner edge — almost always visible
  return 0.5;                     // Outer edge — scattered
}

function generatePattern(): number[] {
  const pattern: number[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const weight = getEdgeWeight(r, c);
      if (weight >= 1) {
        pattern.push(1);
      } else {
        pattern.push(Math.random() < weight ? 1 : 0);
      }
    }
  }
  return pattern;
}

function PixelScatterGrid({ image }: { image: string }) {
  const [mounted, setMounted] = useState(false);
  const [pattern, setPattern] = useState<number[]>([]);

  useEffect(() => {
    setMounted(true);
    setPattern(generatePattern());
    const interval = setInterval(() => {
      setPattern(generatePattern());
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  // Generate SVG mask — each cell is 79px visible + 1px gap = 80px total
  const cellSize = 80;
  const svgWidth = COLS * cellSize;
  const svgHeight = ROWS * cellSize;

  const maskSvg = pattern.length > 0 ? `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}">${pattern.map((visible, i) => {
    if (!visible) return "";
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    return `<rect x="${col * cellSize}" y="${row * cellSize}" width="${cellSize - 1}" height="${cellSize - 1}" fill="white"/>`;
  }).join("")}</svg>` : "";

  const maskUrl = maskSvg ? `url("data:image/svg+xml,${encodeURIComponent(maskSvg)}")` : undefined;

  return (
    <>
      {/* Masked image */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: mounted ? 1 : 0,
          maskImage: maskUrl,
          WebkitMaskImage: maskUrl,
          maskSize: `${svgWidth}px ${svgHeight}px`,
          WebkitMaskSize: `${svgWidth}px ${svgHeight}px`,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "0 0",
          WebkitMaskPosition: "0 0",
        }}
      >
        <Image
          src={image}
          alt=""
          fill
          className="object-cover object-top"
          style={image === "/images/programmes/bcc-hero.webp" ? { objectPosition: "center 36%" } : undefined}
          priority
        />
      </div>
    </>
  );
}

// Hardcoded BCC and Youth Immersion data — will be replaced by Sanity later
const heroData: Record<string, {
  fullName: string[];
  tagline: string;
  shortDescription: string;
  image: string;
  chips: string[];
  logoDark?: string;
  logoClassName?: string;
}> = {
  bcc: {
    fullName: ["Business", "Coaching", "Club"],
    tagline: "BCC PROGRAMME",
    shortDescription: "An annual mentorship and business networking ecosystem for entrepreneurs building sustainable brands and scalable legacy.",
    image: "/images/programmes/bcc-hero.webp",
    chips: ["48 WEEKS", "DR. ABDUSSALAM OMAR", "GLOBAL"],
    logoDark: "/logos/BCC/BCC_dark.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
  deep_immersion: {
    fullName: ["Deep", "Immersion"],
    tagline: "FLAGSHIP LIFE TRANSFORMATION",
    shortDescription: "The award-winning 360-degree flagship life transformation program integrating innovative coaching, holistic healing, and NLP techniques.",
    image: "/images/generated/scene-2.jpg",
    chips: ["360° RETREAT", "NLP & HEALING", "10,000+ LIVES"],
    logoDark: "/logos/DI/di_dark.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
  hea: {
    fullName: ["Human", "Excellence", "Academy"],
    tagline: "HEA — SINCE 2010",
    shortDescription: "The most sought-after, innovative, and ethical coaching, counselling, and leadership development academy in the Middle East and India.",
    image: "/images/about/hea.webp",
    chips: ["SINCE 2010", "ICF / ABNLP", "MIDDLE EAST & INDIA"],
    logoDark: "/logos/HEA/hea.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
  business_immersion: {
    fullName: ["Business", "Immersion"],
    tagline: "RESIDENTIAL EXECUTIVE INTENSIVE",
    shortDescription: "A high-velocity residential program exclusively designed for business owners and enterprise leaders focusing on systems, scalability, and execution.",
    image: "/images/programmes/highlite1.webp",
    chips: ["RESIDENTIAL", "SYSTEMS & SCALE", "500+ ENTERPRISES"],
    logoDark: "/logos/BI/bi_dark.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
  youth_immersion: {
    fullName: ["Youth", "Immersion"],
    tagline: "YOUTH DEVELOPMENT PROGRAMME",
    shortDescription: "A transformational youth development program empowering young adults with confidence, leadership, communication, and purpose-driven living.",
    image: "/images/generated/scene-5.jpg",
    chips: ["YOUNG ADULTS", "LEADERSHIP", "PURPOSE"],
    logoDark: "/logos/YI/yi_dark.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
  teens_immersion: {
    fullName: ["Teens", "Immersion"],
    tagline: "TEEN DEVELOPMENT PROGRAMME",
    shortDescription: "A teen development program helping teenagers build self-confidence, discipline, emotional intelligence, resilience, and positive life habits.",
    image: "/images/generated/scene-6.jpg",
    chips: ["AGES 14–19", "RESILIENCE", "CONFIDENCE"],
    logoDark: "/logos/TI/ti_dark.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
  master_deep_immersion: {
    fullName: ["Master", "Deep", "Immersion"],
    tagline: "ADVANCED TRANSFORMATION",
    shortDescription: "An immersive personal transformation experience inspired by emotional awareness, identity discovery, purpose, and holistic human development.",
    image: "/images/generated/scene-2.jpg",
    chips: ["ADVANCED", "IDENTITY", "PURPOSE"],
    logoDark: "/logos/MDI/mdi_dark.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
  oathmen: {
    fullName: ["OATHMEN®", "Fellowship"],
    tagline: "FROM IDEAS TO IPO",
    shortDescription: "A 1-year practical entrepreneurship fellowship for young founders building ethical, organized, and investment-ready ventures.",
    image: "/images/about/oathman.webp",
    chips: ["1 YEAR", "IDEAS TO IPO", "GLOBAL HYBRID"],
    logoDark: "/logos/OATHMEN/oathmen_dark.png",
    logoClassName: "h-8 sm:h-9 md:h-10 w-auto",
  },
};


export default function ProgrammeHero({ company }: { company: CompanyData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tagRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [leftPos, setLeftPos] = useState(0);

  useEffect(() => {
    const updateGridSnap = () => {
      // Aim for right ~55% of screen on desktop, ~50% on MacBook so title never overlaps image
      const ratio = window.innerWidth >= 1024 && window.innerWidth < 1536 ? 0.5 : 0.45;
      const targetLeft = window.innerWidth * ratio;
      setLeftPos(Math.floor(targetLeft / 80) * 80);
    };

    updateGridSnap();
    window.addEventListener("resize", updateGridSnap);
    
    return () => {
      window.removeEventListener("resize", updateGridSnap);
    };
  }, []);

  const preset =
    heroData[company.slug] ||
    heroData[company.slug.replace(/_/g, "-")] ||
    heroData[company.slug.replace(/-/g, "_")];

  const data = {
    fullName: preset?.fullName || (company.name ? company.name.split(" ") : ["PROGRAMME"]),
    tagline: company.heroTagline || preset?.tagline || `${company.name} PROGRAMME`,
    shortDescription: company.description || preset?.shortDescription || "",
    image: company.heroImage || preset?.image || company.aboutImage || "/images/programmes/hero.webp",
    chips:
      company.heroChips && company.heroChips.length > 0
        ? company.heroChips
        : preset?.chips ||
          (company.highlights && company.highlights.length > 0
            ? company.highlights.slice(0, 3).map((h) => h.stat)
            : ["EXECUTIVE", "DR. ABDUSSALAM OMAR", "GLOBAL"]),
    logoDark: company.heroLogo || preset?.logoDark || "/logos/BCC/BCC_dark.png",
    logoClassName: preset?.logoClassName || "h-8 sm:h-9 md:h-10 w-auto",
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // Tag fades in
      tl.fromTo(
        tagRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8 },
        0.3
      )
      // Title words slam in one by one
      .fromTo(
        titleLineRefs.current.filter(Boolean),
        { opacity: 0, y: 100, rotateX: 40 },
        { opacity: 1, y: 0, rotateX: 0, stagger: 0.15, duration: 1.4 },
        0.4
      )
      // Red line draws across
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1, ease: "power4.out" },
        "-=0.6"
      )
      // Description fades up
      .fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9 },
        "-=0.5"
      )
      // Image reveals with clip-path
      .fromTo(
        imageRef.current,
        { clipPath: "inset(100% 0 0 0)", opacity: 0 },
        { clipPath: "inset(0% 0 0 0)", opacity: 1, duration: 1.6, ease: "power4.inOut" },
        0.6
      )
      // Chips pop in
      .fromTo(
        ".hero-chip",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, stagger: 0.1, duration: 0.6 },
        "-=0.5"
      );

      // Logo marquee — infinite scroll
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          ease: "none",
          duration: 20,
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-screen w-full bg-transparent text-[#111] relative flex items-center"
    >
      {/* Accent: Vertical red line on the left edge */}
      <div className="absolute left-6 lg:left-14 xl:left-16 2xl:left-24 top-0 bottom-0 w-[2px] bg-[#CD1D1D]/20 z-0" />

      {/* Accent: Horizontal red line across center */}
      <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-[#CD1D1D]/10 z-0" />

      {/* Main Content */}
      <div className="container mx-auto px-6 lg:px-14 xl:px-16 2xl:px-24 max-w-[100rem] relative z-20 w-full lg:pb-12 2xl:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">

          {/* Left Column — 7 cols */}
          <div className="lg:col-span-6 2xl:col-span-7 flex flex-col">

            {/* Tag */}
            <div
              ref={tagRef}
              className="flex items-center gap-3 mb-6 lg:mb-5 xl:mb-6 2xl:mb-10 font-courier text-xs md:text-sm lg:text-xs 2xl:text-sm text-zinc-400 tracking-[0.25em] uppercase font-bold opacity-0"
            >
              <div className="w-2 h-2 bg-[#CD1D1D] rounded-full" />
              <span>{data.tagline}</span>
              <div className="flex-1 h-[1px] bg-black/10 ml-4" />
            </div>

            {/* Title */}
            <h1 className="font-helvetica font-bold tracking-tight leading-[0.88] 2xl:leading-[0.85] mb-0 perspective-[800px]">
              {data.fullName.map((word, i) => (
                <span
                  key={i}
                  ref={(el) => { titleLineRefs.current[i] = el; }}
                  className="block text-[14vw] sm:text-[11vw] md:text-[9vw] lg:text-[4.4vw] 2xl:text-[5.8vw] text-[#111] opacity-0 will-change-transform"
                  style={{ transformOrigin: "left center" }}
                >
                  {word.includes("®") ? (
                    <>
                      {word.replace("®", "")}
                      <sup className="text-[0.45em] -top-[0.6em] font-medium ml-1">®</sup>
                    </>
                  ) : (
                    word
                  )}
                  {i === 0 && (
                    <span className="text-[#CD1D1D]">.</span>
                  )}
                </span>
              ))}
            </h1>

            {/* Red Accent Line */}
            <div
              ref={lineRef}
              className="w-16 h-[3px] bg-[#CD1D1D] mt-6 lg:mt-5 xl:mt-6 2xl:mt-8 mb-5 lg:mb-4 2xl:mb-6 origin-left"
              style={{ transform: "scaleX(0)" }}
            />

            {/* Description */}
            <p
              ref={descRef}
              className="font-helvetica font-medium text-zinc-500 text-sm md:text-base lg:text-[15px] xl:text-base 2xl:text-lg leading-relaxed max-w-xl opacity-0"
            >
              {data.shortDescription}
            </p>

            {/* Chips */}
            <div ref={chipsRef} className="flex flex-wrap gap-3 mt-6 lg:mt-5 xl:mt-6 2xl:mt-10 max-w-lg">
              {data.chips.map((chip) => (
                <span
                  key={chip}
                  className="hero-chip px-4 py-1.5 border border-[#111]/20 rounded-full font-courier text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold text-[#111]/70 lg:hover:border-[#CD1D1D] lg:hover:text-[#CD1D1D] transition-all duration-300 cursor-default opacity-0"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Image with Pixel Scatter — fills right side, perfectly aligned to grid */}
      <div
        ref={imageRef}
        className="absolute opacity-0 z-10 hidden lg:block"
        style={{
          top: "0",
          bottom: "0",
          left: leftPos ? `${leftPos}px` : "45%",
          right: "0",
        }}
      >
        {/* Animated Pixel Scatter Grid */}
        <PixelScatterGrid image={data.image} />

        {/* Corner accent */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#CD1D1D]/60 z-20" />
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#CD1D1D]/60 z-20" />
      </div>

      {/* Bottom-right grid coordinates (decorative) */}
      <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-24 font-courier text-[9px] tracking-[0.3em] text-zinc-300 uppercase z-10">
        {company.slug.toUpperCase()} — 001
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="font-courier text-[8px] tracking-[0.3em] text-zinc-400 uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-[#CD1D1D]/40 animate-pulse" />
      </div>

      {/* Logo Marquee Banner */}
      <div className="absolute bottom-0 left-0 w-full z-30 border-y-2 border-black/10 bg-white/90 backdrop-blur-md overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.12)]">
        <div ref={marqueeRef} className="flex items-center gap-24 whitespace-nowrap py-3">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="flex items-center justify-center gap-24 flex-shrink-0 h-10 md:h-12">
              <Image
                src={data.logoDark || "/logos/BCC/BCC_dark.png"}
                alt={company.name}
                width={240}
                height={80}
                className={`${data.logoClassName || "h-8 sm:h-10 w-auto"} object-contain transition-all duration-300 ${
                  i % 2 === 0 ? "opacity-40 grayscale" : "opacity-90"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
