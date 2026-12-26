"use client";

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';


const RedactedText = ({ text, className = "" }: { text: string, className?: string }) => (
  <span className={`relative inline-flex items-center ${className}`}>
    <span className="hidden-text text-white">{text}</span>
    <span style={{ transform: "scaleX(0)" }} className="absolute -inset-x-1 inset-y-[4%] bg-[#CD1D1D] redaction-box origin-right"></span>
  </span>
);

export default function HeroContent() {
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Timeline for the hero text entrance
      const tl = gsap.timeline({ delay: 0.2 });
      // Initial setup for redaction boxes
      gsap.set(".redaction-box", { scaleX: 1, transformOrigin: "right" });
      gsap.set(".hidden-text", { autoAlpha: 0 });
      // Animate the main text words sliding up and fading in
      tl.fromTo(".hero-word",
        { y: 50, opacity: 0, rotateX: 20 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.1, ease: "power3.out" }
      )
        // Then reveal the redacted text
        .to(".redaction-box", {
          scaleX: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "expo.inOut"
        }, "-=0.5")
        .to(".hidden-text", {
          autoAlpha: 1,
          duration: 0.1,
          stagger: 0.1
        }, "-=0.7");
    }, contentRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={contentRef} className="absolute top-0 left-0 w-full h-full flex flex-col text-white z-10 pointer-events-none">
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to bottom, rgba(0,0,0,.6), transparent 28%, rgba(0,0,0,.5) 58%, rgba(0,0,0,.9))"
      }} />
      <div className="absolute inset-4 sm:inset-6 md:inset-8 flex flex-col justify-between">
        {/* Top Editorial Masthead Bar */}
        <div className="w-full px-5 sm:px-8 md:px-10 lg:px-10 2xl:px-12 pt-5 sm:pt-6 md:pt-7 flex items-center justify-between z-20">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#CD1D1D] inline-block" />
            <span className="font-courier text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-white/80 font-medium">
              DR. ABDUSSALAM OMAR
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 font-courier text-[10px] tracking-[0.24em] uppercase text-white/85">
            <span>EXECUTIVE LEADERSHIP</span>
            <span className="w-1 h-1 rounded-full bg-[#CD1D1D]" />
            <span>GLOBAL ADVISORY</span>
          </div>
        </div>

        {/* BOTTOM EDITORIAL BLOCK */}
        <div className="w-full px-5 sm:px-8 md:px-10 lg:px-10 2xl:px-12 pb-6 sm:pb-8 md:pb-10 lg:pb-8 xl:pb-9 2xl:pb-12 z-20 overflow-hidden">
          {/* Eyebrow + Hairline */}
          <div className="flex items-center gap-3 mb-3 sm:mb-4 lg:mb-3 2xl:mb-4">
            <span className="font-courier text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white font-semibold">
              01 // THE EXECUTIVE REALITY
            </span>
            <div className="flex-1 h-[1px] bg-white/15" />
          </div>

          {/* Commanding Condensed Display Headline */}
          <div
            className="flex flex-col gap-y-0.5 sm:gap-y-1 text-left font-bold text-[clamp(27px,8.8vw,36px)] sm:text-[44px] md:text-[50px] lg:text-[clamp(48px,4.8vw,74px)] 2xl:text-[clamp(74px,4.9vw,96px)] uppercase leading-[0.92] tracking-[0.01em] hero-text-content w-full max-w-none"
            style={{ fontFamily: 'var(--font-hero-display), sans-serif' }}
          >
            <div className="flex flex-wrap items-baseline gap-x-[0.22em]">
              <span className="hero-word inline-block text-white/95">YOU ARE EXECUTING</span>
              <RedactedText text="CRITICAL" className="hero-word inline-block" />
            </div>

            <div className="flex flex-wrap items-baseline gap-x-[0.22em]">
              <RedactedText text="MULTI-MILLION" className="hero-word inline-block" />
              <span className="hero-word inline-block text-white/95">DOLLAR SCALING DECISIONS</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-[0.22em]">
              <span className="hero-word inline-block text-white/95">ON</span>
              <RedactedText text="DANGEROUSLY" className="hero-word inline-block" />
              <RedactedText text="ISOLATED" className="hero-word inline-block" />
              <span className="hero-word inline-block text-white/95">FRAGMENTS<span className="text-[#CD1D1D]">.</span></span>
            </div>
          </div>

          {/* Bottom Meta Strip & Scroll Cue */}
          <div className="mt-4 sm:mt-5 lg:mt-4 2xl:mt-6 pt-3.5 sm:pt-4 border-t border-white/20 pr-12 sm:pr-16 flex items-center justify-between gap-4">
            <p className="text-[11px] sm:text-xs md:text-sm text-white/85 font-normal tracking-wide max-w-md leading-relaxed">
              Transforming leaders, aligning purpose, and architecting scalable enterprises for over two decades.
            </p>
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <span className="font-courier text-[10px] tracking-[0.26em] uppercase text-white/85">
                Scroll to explore
              </span>
              <span className="w-8 h-[1px] bg-white/25 relative overflow-hidden inline-block">
                <span className="absolute inset-0 bg-[#CD1D1D] animate-pulse" />
              </span>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
