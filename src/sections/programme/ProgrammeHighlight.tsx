"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import type { CompanyData } from "@/constants/companies";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_PILLAR_IMAGES = [
  "/images/programmes/highlite1.webp",
  "/images/programmes/highlite2.webp",
  "/images/programmes/highlite3.webp",
  "/images/programmes/highlite4.webp",
];

const PillarIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "shield":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    case "layers":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      );
    case "heart":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      );
    case "globe":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      );
    case "users":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      );
    case "compass":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" strokeWidth={1} />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" strokeWidth={1} />
        </svg>
      );
    case "brain":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04zm5 0A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04z" />
        </svg>
      );
    case "sparkles":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.286L13 21l-2.286-6.857L5 12l5.714-2.286L13 3z" />
        </svg>
      );
    case "target":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" strokeWidth={1} />
          <circle cx="12" cy="12" r="6" strokeWidth={1} />
          <circle cx="12" cy="12" r="2" strokeWidth={1} />
        </svg>
      );
    case "shield-check":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
    case "user-round-search":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="10" cy="8" r="5" strokeWidth={1} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M2 21a8 8 0 0110.434-7.62" />
          <circle cx="17" cy="17" r="3" strokeWidth={1} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="m21 21-1.9-1.9" />
        </svg>
      );
    case "user-round":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="5" strokeWidth={1} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 21a8 8 0 10-16 0" />
        </svg>
      );
    case "calendar-check":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth={1} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 2v4M8 2v4m-5 4h18m-9 4l2 2 4-4" />
        </svg>
      );
    case "messages-square":
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14 9a2 2 0 01-2 2H6l-3 3V4a2 2 0 012-2h7a2 2 0 012 2v5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M18 9h2a2 2 0 012 2v7l-3-3h-5a2 2 0 01-2-2v-1" />
        </svg>
      );
    default:
      return (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" strokeWidth={1} />
        </svg>
      );
  }
};

export default function ProgrammeHighlight({ company }: { company: CompanyData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<(HTMLDivElement | null)[]>([]);
  const bgLayersRef = useRef<(HTMLDivElement | null)[]>([]);

  // Use the pillars data, or fallback if none exists
  const pillars = (company.pillars && company.pillars.length > 0 ? company.pillars : [
    { title: "Ethical Leadership", focus: "Integrity", concept: "Build with purpose.", icon: "shield", image: DEFAULT_PILLAR_IMAGES[0] },
    { title: "Scalable Systems", focus: "Operational Excellence", concept: "System-driven growth.", icon: "layers", image: DEFAULT_PILLAR_IMAGES[1] },
    { title: "Personal Mastery", focus: "Balanced Life", concept: "Sustainable success.", icon: "heart", image: DEFAULT_PILLAR_IMAGES[2] },
    { title: "Legacy Building", focus: "Mentorship", concept: "Outlast the founders.", icon: "globe", image: DEFAULT_PILLAR_IMAGES[3] }
  ]).map((p, i) => ({
    ...p,
    image: p.image || DEFAULT_PILLAR_IMAGES[i % DEFAULT_PILLAR_IMAGES.length]
  }));

  useEffect(() => {
    if (pillars.length === 0) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      // Setup initial states
      pillars.forEach((_, i) => {
        const el = pillarsRef.current[i];
        const bgEl = bgLayersRef.current[i];
        if (el) {
          if (i === 0) {
            gsap.set(el, { opacity: 1, y: 0, filter: isMobile ? "none" : "blur(0px)" });
          } else {
            gsap.set(el, { opacity: 0, y: isMobile ? 25 : 80, filter: isMobile ? "none" : "blur(10px)" });
          }
        }
        if (bgEl) {
          if (i === 0) {
            gsap.set(bgEl, { opacity: 1, scale: 1 });
          } else {
            gsap.set(bgEl, { opacity: 0, scale: 1.05 });
          }
        }
      });

      // Master scroll timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1, // Smooth scrub
        }
      });

      // Orchestrate the overlapping fade in/out sequence
      pillars.forEach((_, i) => {
        const el = pillarsRef.current[i];
        const bgEl = bgLayersRef.current[i];
        
        // If not the first, animate it IN
        if (i > 0) {
          if (el) {
            tl.to(el, {
              opacity: 1,
              y: 0,
              ...(isMobile ? {} : { filter: "blur(0px)" }),
              duration: 1,
              ease: "power2.out"
            }, i * 2 - 1);
          }
          if (bgEl) {
            tl.to(bgEl, {
              opacity: 1,
              scale: 1,
              duration: 1,
              ease: "power2.out"
            }, i * 2 - 1);
          }
        }

        // Hold segment (does nothing visually, just occupies scroll time)
        tl.to(el, { duration: 1 }, i * 2);

        // If not the last, animate it OUT
        if (i < pillars.length - 1) {
          if (el) {
            tl.to(el, {
              opacity: 0,
              y: isMobile ? -25 : -80,
              ...(isMobile ? {} : { filter: "blur(10px)" }),
              duration: 1,
              ease: "power2.in"
            }, i * 2 + 1);
          }
          if (bgEl) {
            tl.to(bgEl, {
              opacity: 0,
              scale: 1.05,
              duration: 1,
              ease: "power2.in"
            }, i * 2 + 1);
          }
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [pillars]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0a0a0a] text-white h-[calc(150vh*var(--pillar-count))] md:h-[calc(100vh*var(--pillar-count))]"
      style={{ "--pillar-count": pillars.length } as React.CSSProperties}
    >
      <div 
        ref={containerRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center"
      >
        {/* Background Image Slides with Black Light Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          {pillars.map((pillar, index) => (
            <div
              key={`bg-${index}`}
              ref={(el) => { bgLayersRef.current[index] = el; }}
              className="absolute inset-0 w-full h-full will-change-transform"
            >
              {/* Pillar Image */}
              <div className="relative w-full h-full">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className={`object-cover w-full h-full ${
                    index === 0
                      ? "object-[center_32%] sm:object-[center_35%]"
                      : index === 1 
                      ? "object-[center_18%] sm:object-[center_20%]" 
                      : "object-center"
                  }`}
                />
              </div>

              {/* Black Light Overlay System - calibrated for enhanced visibility */}
              {/* Layer 1: Base Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 sm:bg-black/35" />

              {/* Layer 2: Radial Black Light Vignette */}
              <div 
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.2) 0%, rgba(10, 10, 10, 0.5) 60%, rgba(10, 10, 10, 0.85) 100%)"
                }}
              />

              {/* Layer 3: Subtle Red Stage Accent */}
              <div 
                className="absolute inset-0 mix-blend-screen opacity-60"
                style={{
                  background: "radial-gradient(ellipse at 50% 50%, rgba(205, 29, 29, 0.12) 0%, transparent 65%)"
                }}
              />

              {/* Layer 4: Vertical Edge Fade */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/90 via-transparent via-15% to-[#0a0a0a]/90" />

              {/* Layer 5: Architectural Grid */}
              <div 
                className="absolute inset-0 opacity-[0.10]"
                style={{ 
                  backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.2) 1px, transparent 1px)', 
                  backgroundSize: '80px 80px' 
                }} 
              />
            </div>
          ))}
        </div>

        {/* Top Header Fixed overlay */}
        <div className="absolute top-8 sm:top-10 md:top-16 lg:top-10 2xl:top-16 left-0 right-0 w-full px-5 sm:px-8 lg:px-16 2xl:px-24 max-w-[100rem] mx-auto z-20 flex justify-center md:justify-between items-center pointer-events-none">
            <span className="font-courier text-xs sm:text-sm uppercase tracking-[0.25em] md:tracking-[0.3em] text-[#CD1D1D] font-bold block text-center md:text-left lg:ml-44 2xl:ml-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"> 
              {company.pillarsTagline || "THE CORE FRAMEWORK"} 
            </span>
            <span className="font-helvetica text-xs md:text-sm text-zinc-300 font-bold hidden md:block uppercase tracking-widest drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              {company.pillarsSubtitle || `${company.name} Pillars`}
            </span>
        </div>

        {/* Center Container for Animated Pillars */}
        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 h-[75vh] md:h-[70vh] flex items-center justify-center z-10 pointer-events-none">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              ref={(el) => { pillarsRef.current[index] = el; }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center will-change-transform px-3 sm:px-6"
            >
              {/* Massive Watermark Number in background */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/[0.04] -z-10 font-helvetica font-black leading-none select-none tracking-tighter" 
                style={{ fontSize: "clamp(12rem, 36vw, 42rem)" }}
              >
                0{index + 1}
              </div>

              {/* Progress Counter */}
              <div className="font-courier text-[#CD1D1D] font-bold text-sm sm:text-base mb-3 sm:mb-4 md:mb-6 lg:mb-4 2xl:mb-6 tracking-[0.2em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                0{index + 1} / 0{pillars.length}
              </div>

              {/* Massive Title */}
              <h3 className="font-helvetica text-3xl sm:text-4xl md:text-5xl lg:text-[3rem] xl:text-[3.5rem] 2xl:text-[4.5rem] font-bold tracking-tight text-white mb-3 sm:mb-5 md:mb-8 lg:mb-5 2xl:mb-8 leading-[1.08] sm:leading-[1.05] md:leading-[0.98] 2xl:leading-[0.95] max-w-sm sm:max-w-xl md:max-w-4xl drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
                {pillar.title}
              </h3>

              {/* Focus Badge */}
              <div className="inline-block border border-white/20 bg-black/60 rounded-full px-5 sm:px-6 py-2 backdrop-blur-md mb-4 sm:mb-5 md:mb-8 lg:mb-5 2xl:mb-8 shadow-2xl max-w-[94vw] sm:max-w-lg">
                <span className="font-courier text-xs sm:text-sm uppercase tracking-wider sm:tracking-widest text-zinc-200 leading-tight block sm:inline">
                  Focus: <strong className="text-white">{pillar.focus}</strong>
                </span>
              </div>

              {/* Concept Paragraph */}
              <p className="font-helvetica text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl text-zinc-200/95 max-w-md sm:max-w-xl md:max-w-3xl leading-relaxed font-normal sm:font-medium drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] px-1 sm:px-0">
                {pillar.concept}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

