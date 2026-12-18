"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/layout/Navbar";
import { companiesData, type CompanyData } from "@/constants/companies";
import initialPrograms from "@/data/programs.json";

const AbstractIcon = ({ index }: { index: number }) => {
  const type = index % 3;
  if (type === 0) return (
    <svg width="48" height="48" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#111]">
      <circle cx="16" cy="16" r="6" fill="currentColor"/>
      <path d="M16 0v6 M16 26v6 M0 16h6 M26 16h6 M4.7 4.7l4.2 4.2 M23.1 23.1l4.2 4.2 M27.3 4.7l-4.2 4.2 M8.9 23.1l-4.2 4.2" strokeLinecap="square"/>
    </svg>
  );
  if (type === 1) return (
    <svg width="48" height="48" viewBox="0 0 32 32" fill="currentColor" className="text-[#111]">
       {[6, 16, 26].map((x) => 
         [6, 16, 26].map((y) => (
           <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" />
         ))
       )}
    </svg>
  );
  if (type === 2) return (
    <svg width="48" height="48" viewBox="0 0 32 32" fill="currentColor" className="text-[#111]">
       <rect x="13.5" y="2" width="5" height="10" />
       <rect x="13.5" y="20" width="5" height="10" />
       <rect x="2" y="13.5" width="10" height="5" />
       <rect x="20" y="13.5" width="10" height="5" />
       <rect x="6" y="6" width="5" height="8" transform="rotate(45 8.5 10)" />
       <rect x="22" y="22" width="5" height="8" transform="rotate(45 24.5 26)" />
       <rect x="22" y="6" width="5" height="8" transform="rotate(-45 24.5 10)" />
       <rect x="6" y="22" width="5" height="8" transform="rotate(-45 8.5 26)" />
    </svg>
  );
  return null;
};

const programImages = [
  "/images/generated/scene-1.jpg",
  "/images/generated/scene-2.jpg",
  "/images/generated/scene-3.jpg",
  "/images/generated/scene-4.jpg",
  "/images/generated/scene-5.jpg",
  "/images/generated/scene-6.jpg",
];

const programCustomImages: Record<string, [string, string]> = {
  bcc: [
    "/images/generated/scene-1.jpg",
    "/images/programmes/bcc-about-bg.webp",
  ],
  deep_immersion: [
    "/images/generated/scene-2.jpg",
    "/images/about/travel.webp",
  ],
  hea: [
    "/images/generated/scene-3.jpg",
    "/images/about/hea.webp",
  ],
  business_immersion: [
    "/images/programmes/highlite1.webp",
    "/images/programmes/highlite2.webp",
  ],
  oathmen: [
    "/images/generated/scene-4.jpg",
    "/images/about/oathman.webp",
  ],
};

export default function ProgrammesListingPage() {
  const [programs, setPrograms] = useState<CompanyData[]>(initialPrograms as CompanyData[]);
  const marqueeRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    fetch("/api/admin/programs")
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data && json.data.length > 0) {
          setPrograms(json.data);
        }
      })
      .catch((err) => console.error("Error fetching programmes:", err));
  }, []);

  // Custom cursor state
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (target && target.closest('.program-card-item')) {
        setIsHoveringCard(true);
      } else {
        setIsHoveringCard(false);
      }
    };
    
    const handleScroll = () => {
      setIsHoveringCard(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Endless Marquee Animation
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 40,
        repeat: -1,
      });

      // 2. Staggered Grid Entrance
      gsap.fromTo(
        ".program-card-item",
        { y: 150, opacity: 0, rotationY: 10, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          rotationY: 0,
          scale: 1,
          stagger: 0.1,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".program-grid",
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#111] relative z-10 -mb-[15vh] pb-[20vh] rounded-b-[2rem] md:rounded-b-[4rem] shadow-2xl overflow-hidden cursor-default">
      
      {/* Navbar overlay */}
      <div className="sticky top-0 z-[110]">
        <Navbar />
      </div>

      {/* Custom Follower Cursor */}
      <div 
        className="fixed top-0 left-0 w-24 h-24 rounded-full bg-[#CD1D1D] text-white flex items-center justify-center font-helvetica font-bold tracking-widest text-sm pointer-events-none z-[100] transition-opacity duration-300"
        style={{ 
          transform: `translate(${cursorPos.x - 48}px, ${cursorPos.y - 48}px) scale(${isHoveringCard ? 1 : 0})`,
          opacity: isHoveringCard ? 1 : 0,
          transition: 'transform 0.1s ease-out, opacity 0.3s ease, scale 0.3s ease'
        }}
      >
        EXPLORE
      </div>

      <section className="pt-24 md:pt-32 lg:pt-16 xl:pt-20 2xl:pt-32 relative z-20">
        {/* Back to Home Button */}
        <div className="px-6 md:px-16 lg:px-8 2xl:px-16 mb-6 lg:mb-4 2xl:mb-6">
          <Link 
            href="/" 
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-none bg-[#111] lg:hover:bg-[#CD1D1D] text-white transition-all shadow-sm border border-[#111] font-helvetica font-bold text-xs sm:text-sm tracking-wider uppercase"
          >
            <svg className="w-4 h-4 transition-transform lg:group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Huge Scrolling Text Marquee */}
        <div className="relative w-full overflow-hidden flex border-b-[3px] border-[#111] pb-2 md:pb-4 mb-2 perspective-1000">
          <div ref={marqueeRef} className="flex whitespace-nowrap min-w-fit origin-left">
             {[...Array(6)].map((_, i) => (
               <h1 key={i} className="font-helvetica font-bold text-[16vw] lg:text-[10.5vw] xl:text-[11vw] 2xl:text-[16vw] leading-[0.8] tracking-normal px-12 md:px-16 text-[#111]">
                 Our Programmes
               </h1>
             ))}
          </div>
        </div>
        
        {/* Sub Header Toolbar */}
        <div className="w-full px-4 md:px-8 py-3 md:py-4 flex flex-col md:flex-row items-start md:items-center justify-between border-b-[2px] border-[#111]/10 gap-4 md:gap-0">
          <div className="font-helvetica font-bold text-lg md:text-xl lg:text-base xl:text-lg 2xl:text-xl min-w-[80px]">
            ({programs.length})
          </div>
          <div className="font-helvetica font-bold text-lg md:text-xl lg:text-base xl:text-lg 2xl:text-xl text-left md:text-center flex-1">
            Transformational Programs for Ambitious Leaders
          </div>
          <div className="w-full md:w-auto flex justify-start md:justify-end">
            <button className="bg-[#CD1D1D] text-white font-helvetica font-black text-2xl lg:text-base xl:text-lg 2xl:text-2xl uppercase tracking-tight px-6 py-2 rounded-full lg:hover:bg-black transition-colors shadow-lg">
              VIEW ROADMAP
            </button>
          </div>
        </div>
        
        {/* Grid of Cards */}
        <div className="program-grid w-full px-4 md:px-8 mt-12 md:mt-24 lg:mt-14 xl:mt-16 2xl:mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-y-16 lg:gap-y-10 xl:gap-y-12 2xl:gap-y-16">
           {programs.map((company, i) => {
             const defaultImg1 = programImages[(i * 2) % programImages.length];
             const defaultImg2 = programImages[(i * 2 + 1) % programImages.length];
             const fallbackPair = programCustomImages[company.slug] || [defaultImg1, defaultImg2];
             const img1 = company.cardImages?.[0] || fallbackPair[0];
             const img2 = company.cardImages?.[1] || fallbackPair[1];
             const bgImg = company.cardBgImage;

             return (
               <Link 
                 href={`/programme/${company.slug}`}
                 key={company.slug} 
                 className="program-card-item relative group cursor-none perspective-1000 z-10 lg:hover:z-50 block"
               >
                  
                  {/* Pop-out Image 1 (Bottom Left) */}
                  <div className="absolute inset-0 m-auto w-[85%] h-[220px] md:h-[260px] rounded-2xl overflow-hidden z-0 opacity-0 scale-75 lg:group-hover:scale-100 lg:group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] lg:group-hover:-translate-x-[35%] lg:group-hover:translate-y-[60%] lg:group-hover:-rotate-[12deg] shadow-2xl pointer-events-none">
                    <Image src={img1} alt="" fill className="object-cover" />
                  </div>

                  {/* Pop-out Image 2 (Bottom Right) */}
                  <div className="absolute inset-0 m-auto w-[85%] h-[220px] md:h-[260px] rounded-2xl overflow-hidden z-0 opacity-0 scale-75 lg:group-hover:scale-100 lg:group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] lg:group-hover:translate-x-[35%] lg:group-hover:translate-y-[45%] lg:group-hover:rotate-[10deg] shadow-2xl pointer-events-none">
                    <Image src={img2} alt="" fill className="object-cover" />
                  </div>

                  {/* Main Card */}
                  <div className="relative z-10 bg-[#FAF8F5] border-[2px] border-[#e4e0d5] rounded-[2rem] overflow-hidden p-8 md:p-10 lg:p-7 xl:p-8 2xl:p-10 flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] lg:group-hover:-translate-y-12 lg:group-hover:-rotate-2 lg:group-hover:scale-[1.03] lg:group-hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] lg:group-hover:border-[#111] h-full min-h-[380px] md:min-h-[420px] lg:min-h-[320px] xl:min-h-[350px] 2xl:min-h-[420px] w-full transform-gpu origin-bottom">
                    {/* Transparent Background Image */}
                    {bgImg && (
                      <div className="absolute inset-0 z-0 pointer-events-none select-none">
                        <Image
                          src={bgImg}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover opacity-[0.30] lg:group-hover:opacity-[0.40] lg:group-hover:scale-105 transition-all duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/55 via-[#FAF8F5]/30 to-[#FAF8F5]/75" />
                      </div>
                    )}

                    <div className="relative z-10">
                      <div className="mb-10 lg:mb-6 xl:mb-7 2xl:mb-10 text-[#111]">
                        <AbstractIcon index={i} />
                      </div>
                      <h2 className="font-helvetica font-bold text-3xl md:text-4xl lg:text-2xl xl:text-[1.7rem] 2xl:text-4xl leading-[0.95] 2xl:leading-[0.9] tracking-normal mb-6 lg:mb-4 2xl:mb-6 text-[#111]">
                          {company.name}
                      </h2>
                    </div>
                    
                    <div className="relative z-10">
                      <p className="font-helvetica font-medium text-zinc-600 text-sm md:text-base lg:text-[13.5px] xl:text-[14.5px] 2xl:text-base leading-relaxed line-clamp-4">
                        {company.description}
                      </p>
                    </div>
                  </div>
               </Link>
             );
           })}
        </div>

      </section>
    </main>
  );
}
