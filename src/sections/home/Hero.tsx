"use client";

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import HeroCanvas, { FRAME_COUNT, HeroCanvasHandle } from './HeroCanvas';
import HeroContent from './HeroContent';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<HTMLDivElement>(null);
  const canvasHandleRef = useRef<HeroCanvasHandle>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const container = containerRef.current;
    if (!container) return;

    const header = document.querySelector<HTMLElement>("body > header");
    const main = container.parentElement;
    const updateHeight = () => {
      if (header) main?.style.setProperty("--nav-height", header.offsetHeight + "px");
    };
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    if (header) observer.observe(header);

    const ctx = gsap.context(() => {
      const obj = { frame: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: () => 'top top+=' + container.offsetTop,
          end: () => '+=' + window.innerHeight * 2,
          scrub: true, // Lenis already smooths scrolling. Keep frames in sync.
          pin: false, // We use native CSS sticky instead of GSAP pin for better React compatibility
          invalidateOnRefresh: true,
        }
      });

      // 1. Unblur the canvas during the first 10% of the scroll
      if (blurRef.current) {
        tl.to(blurRef.current, {
          filter: 'blur(0px)',
          duration: 0.1,
          ease: 'power1.out'
        }, 0);
      }

      tl.to(obj, {
        frame: FRAME_COUNT - 1,
        duration: 0.9, // Hold the final pose for the last 10% of the scroll.
        ease: 'none',
        onUpdate: () => canvasHandleRef.current?.renderFrame(obj.frame),
      }, 0);

      // 4. Animate Redactions and Background
      if (contentRef.current) {
        const textContent = contentRef.current.querySelector('.hero-text-content');
        const overlay = contentRef.current.querySelector('.hero-overlay');

        if (textContent) {
          // Animate redaction reveal
          const hiddenTexts = textContent.querySelectorAll('.hidden-text');
          const redactionBoxes = textContent.querySelectorAll('.redaction-box');

          // Make text visible (still covered by red boxes initially)
          tl.set(hiddenTexts, { autoAlpha: 1 }, 0.02);

          // Shrink the red boxes to reveal the text
          tl.to(redactionBoxes, {
            scaleX: 0,
            duration: 0.15,
            stagger: 0.05,
            ease: 'power3.inOut'
          }, 0.05);
        }

        if (overlay) {
          tl.to(overlay, {
            opacity: 1,
            duration: 1,
            ease: 'none'
          }, 0);
        }
      }
    }, container);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    // Keep the last frame pinned for one extra hero height as About slides over it.
    <section ref={containerRef} className="relative w-full bg-black" style={{ height: "calc(200vh + 2 * (100vh - var(--nav-height, 68px)))" }}>
      {/* The sticky wrapper stays locked to the screen while scrolling through the container */}
      <div ref={stickyRef} className="sticky left-0 w-full overflow-hidden" style={{ top: "var(--nav-height, 68px)", height: "calc(100vh - var(--nav-height, 68px))" }}>
        <div ref={blurRef} className="absolute inset-0 w-full h-full z-0" style={{ filter: 'blur(4px)' }}>
          <HeroCanvas ref={canvasHandleRef} />
        </div>
        <HeroContent ref={contentRef} />
      </div>
    </section>
  );
}
