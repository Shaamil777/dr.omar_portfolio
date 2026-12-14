"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutHero() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-text",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "expo.out", delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[90vh] md:h-[100vh] flex items-center justify-center bg-[#111] overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/about/DSC05474.png"
          alt="Dr. Abdussalam Omar"
          fill
          className="object-cover opacity-35 grayscale"
          priority
        />
        {/* Gradient overlays to blend into the black background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111]/60 via-transparent to-[#111]/60" />
      </div>

      <div ref={textRef} className="relative z-10 container mx-auto px-6 lg:px-12 flex flex-col items-center justify-center text-center mt-20 lg:mt-10 xl:mt-12 2xl:mt-20">
        <span className="hero-text font-courier text-xs md:text-sm lg:text-xs 2xl:text-sm uppercase tracking-[0.4em] text-[#CD1D1D] font-bold mb-6 lg:mb-4 2xl:mb-6 block">
          PURPOSE • LEADERSHIP • TRANSFORMATION
        </span>
        <h1 className="hero-text font-helvetica text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(44px,4.3vw,76px)] 2xl:text-[6.5rem] font-bold tracking-tight leading-[0.95] 2xl:leading-[0.9] text-white max-w-[85rem] lg:max-w-5xl xl:max-w-6xl 2xl:max-w-[85rem] mb-8 lg:mb-6 2xl:mb-8">
          Healing People.<br />
          <span>Developing Leaders.</span><br />
          Building Purpose-Driven Organizations.
        </h1>
        <p className="hero-text font-helvetica text-sm md:text-xl lg:text-[clamp(14px,1.1vw,18px)] 2xl:text-xl text-white/70 font-medium tracking-wide max-w-4xl border-t border-white/10 pt-6 lg:pt-4 2xl:pt-6">
          Business Leadership Coach • Human Transformation Expert • Branding Strategist • Entrepreneur
        </p>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 lg:bottom-6 2xl:bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center hero-text">
        <span className="font-courier text-xs uppercase tracking-widest text-white/50 mb-2">Scroll</span>
        <div className="w-[1px] h-12 lg:h-8 2xl:h-12 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-white animate-pulse" />
        </div>
      </div>
    </section>
  );
}
