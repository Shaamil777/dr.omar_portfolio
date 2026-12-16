"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const companies = [
  {
    id: "bcc",
    name: "BCC - SINCE 2020", 
    description: "An annual mentorship and business networking ecosystem designed to help entrepreneurs structure scalable growth.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200",
    logo: "/logos/BCC/bcc_light.png",
    color: "#8E1624", 
  },
  {
    id: "deep_immersion",
    name: "DEEP IMMERSION", 
    description: "The flagship life transformation program integrating innovative coaching, holistic healing, and NLP techniques.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
    logo: "/logos/DI/di_light.png",
    color: "#52111B", 
  },
  {
    id: "hea",
    name: "HEA - SINCE 2010", 
    description: "The most sought-after coaching, counselling, and training & development provider in the Middle East and India.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200",
    logo: "/logos/HEA/hea_light.png",
    color: "#083663", 
  },
  {
    id: "business_immersion",
    name: "BUSINESS IMMERSION", 
    description: "A residential program exclusively designed for business owners and leaders, focusing on productivity and leadership.",
    image: "/images/programmes/highlite1.webp",
    logo: "/logos/BI/bi_light.png", 
    color: "#1B2E3C", 
    imagePosition: "center 30%",
  },
  {
    id: "oathmen",
    name: "OATHMEN", 
    description: "A premier initiative crafting future leaders with resilience, ethics, and strategic discipline.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200",
    logo: "/logos/OATHMEN/oathmen_light.png", 
    color: "#08362D", 
  },
  {
    id: "youth_immersion",
    name: "YOUTH IMMERSION", 
    description: "A transformative immersion program for young adults focused on purpose-discovery, personal growth, and clarity.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1200",
    logo: "/logos/YI/yi_light.png",
    color: "#121214", 
  },
  {
    id: "teens_immersion",
    name: "TEENS IMMERSION", 
    description: "A transformative experience for teenagers aged 14 to 19, exploring potential and developing resilience.",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&q=80&w=1200",
    logo: "/logos/TI/ti_light.png",
    color: "#7E1633", 
  },
];

export default function Entrepreneur() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  
  const [activeIndex, setActiveIndex] = useState(1);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringCard, setIsHoveringCard] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      // Smart detection: instantly re-enable the cursor if they move the mouse while over a card
      const target = e.target as HTMLElement;
      if (target && target.closest('.entrepreneur-card')) {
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

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => track.scrollWidth - window.innerWidth;
      
      // 1. Horizontal Scroll Animation
      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none"
      });

      const dispatchNavbarToggle = (hide: boolean) => {
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("toggle-navbar-hide", { detail: { hide } })
          );
        }
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${getScrollAmount()}`,
        pin: true,
        animation: tween,
        scrub: 1.5, // Smooth scrub
        invalidateOnRefresh: true,
        onToggle: (self) => {
          dispatchNavbarToggle(self.isActive);
        },
        onUpdate: (self) => {
          if (self.isActive) {
            dispatchNavbarToggle(true);
          }
        },
      });

      // 3. Card Parallax, Stagger & Dynamic Background Colors
      gsap.utils.toArray('.entrepreneur-card').forEach((card: any, index: number) => {
        const imageWrapper = card.querySelector('.parallax-wrapper');
        const inner = card.querySelector('.card-inner');
        const companyColor = companies[index].color;
        
        // Dynamic Background Color Transition & Counter Update
        ScrollTrigger.create({
          trigger: card,
          start: "left center", // Trigger when left edge hits center
          end: "right center",
          containerAnimation: tween,
          onEnter: () => {
            gsap.to(section, { backgroundColor: companyColor, duration: 0.8, ease: "power2.out" });
            setActiveIndex(index + 1);
          },
          onEnterBack: () => {
            gsap.to(section, { backgroundColor: companyColor, duration: 0.8, ease: "power2.out" });
            setActiveIndex(index + 1);
          },
        });

        // Horizontal Image Parallax
        gsap.fromTo(imageWrapper, 
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "left right",
              end: "right left",
              containerAnimation: tween,
              scrub: true,
            }
          }
        );
        
        // Staggered Reveal
        gsap.fromTo(inner,
          { opacity: 0, y: 150, scale: 0.85, rotateZ: 2 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateZ: 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "left 95%",
              end: "left 35%",
              containerAnimation: tween,
              scrub: 1,
            }
          }
        );
      });
    }, section);

    return () => {
      ctx.revert();
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("toggle-navbar-hide", { detail: { hide: false } })
        );
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="entrepreneur-section" style={{ backgroundColor: companies[0].color }} className="text-white h-[100vh] relative overflow-hidden pt-4 md:pt-12 lg:pt-6 flex flex-col justify-center cursor-default">
      
      {/* Custom Follower Cursor */}
      <div 
        className="fixed top-0 left-0 w-24 h-24 rounded-full border border-white/40 backdrop-blur-md bg-white/10 text-white flex items-center justify-center font-helvetica font-bold tracking-widest text-sm pointer-events-none z-[100] transition-opacity duration-300"
        style={{ 
          transform: `translate(${cursorPos.x - 48}px, ${cursorPos.y - 48}px) scale(${isHoveringCard ? 1 : 0})`,
          opacity: isHoveringCard ? 1 : 0,
          transition: 'transform 0.1s ease-out, opacity 0.3s ease, scale 0.3s ease'
        }}
      >
        EXPLORE
      </div>

      {/* Header Container */}
      <div className="px-6 md:px-12 lg:px-14 xl:px-16 2xl:px-24 w-full flex-shrink-0 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-2 md:mb-3 lg:mb-2">
          <h2 className="text-3xl md:text-4xl lg:text-[clamp(26px,2.3vw,38px)] 2xl:text-5xl font-bold uppercase leading-[0.95] 2xl:leading-[0.9] tracking-normal max-w-[1000px]" style={{fontFamily: "var(--font-helvetica, sans-serif)"}}>
            BUILDING VENTURES THAT CONNECT, PERFORM, AND MOVE PEOPLE
          </h2>
          <span className="text-xl md:text-2xl lg:text-lg xl:text-xl 2xl:text-3xl font-bold uppercase tracking-wide mt-4 md:mt-0 md:pl-8 whitespace-nowrap" style={{fontFamily: "var(--font-helvetica, sans-serif)"}}>
            THE WORK
          </span>
        </div>
        
        <div className="w-full h-[2px] bg-white/30 mb-2 md:mb-3 lg:mb-2"></div>
        
        <div className="flex justify-between items-center text-xs md:text-sm lg:text-xs xl:text-sm 2xl:text-base font-bold mb-4 md:mb-8 lg:mb-3 xl:mb-4 2xl:mb-4 tracking-tight">
          <span>What we&apos;ve built</span>
          <span className="text-right font-courier tracking-widest whitespace-nowrap min-w-fit">
            {activeIndex.toString().padStart(2, '0')} / {companies.length.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* GSAP Track Container */}
      <div className="pl-6 md:pl-12 lg:pl-14 xl:pl-16 2xl:pl-24 pb-4 md:pb-6 lg:pb-4 flex-1 flex items-center min-h-0 relative z-10">
        <div ref={trackRef} className="flex gap-4 md:gap-12 lg:gap-10 2xl:gap-12 w-[max-content] items-start">
          {companies.map((company) => (
            <div 
              key={company.id} 
              className="entrepreneur-card w-[85vw] md:w-[75vw] lg:w-[46vw] xl:w-[46vw] 2xl:w-[50vw] flex flex-col shrink-0 group cursor-none"
            >
              <div className="card-inner flex flex-col w-full origin-bottom transform-gpu">
                <div className="relative w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[16/9] max-h-[42vh] md:max-h-[48vh] lg:max-h-[38vh] xl:max-h-[42vh] 2xl:max-h-[48vh] rounded-none overflow-hidden mb-3 md:mb-4 lg:mb-3 xl:mb-4 2xl:mb-6 bg-zinc-800 shadow-[0_10px_30px_rgba(0,0,0,0.2)] md:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                  <div className="parallax-wrapper absolute top-0 left-[-5%] w-[110%] h-full">
                    <Image 
                      src={company.image} 
                      alt={company.name} 
                      fill 
                      sizes="(max-width: 768px) 85vw, (max-width: 1024px) 75vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-out lg:group-hover:scale-[1.03]" 
                      style={{ objectPosition: (company as any).imagePosition || "center center" }}
                    />
                  </div>
                </div>
                
                <div className="card-content flex flex-col-reverse lg:flex-row gap-3 md:gap-6 lg:gap-4 xl:gap-6 2xl:gap-8 justify-between items-start lg:items-center mt-1">
                  {/* Left Side: Title & Description */}
                  <div className="flex flex-col gap-1 md:gap-3 lg:gap-1.5 xl:gap-2 2xl:gap-4 lg:w-[68%] 2xl:w-[65%]">
                    <h3 className="text-2xl md:text-3xl lg:text-[clamp(20px,1.75vw,30px)] 2xl:text-4xl font-bold uppercase tracking-wide leading-[0.95] 2xl:leading-[0.9]" style={{fontFamily: "var(--font-helvetica, sans-serif)"}}>
                      {company.name}
                    </h3>
                    <p className="text-white/70 text-xs md:text-base lg:text-[clamp(13px,0.95vw,16px)] 2xl:text-lg font-medium leading-relaxed max-w-2xl line-clamp-3 md:line-clamp-none">
                      {company.description}
                    </p>
                  </div>
                  
                  {/* Right Side: Larger Logo */}
                  <div className="w-full lg:w-[32%] 2xl:w-[35%] flex justify-start lg:justify-end">
                    {company.logo && (
                      <div className="relative h-12 w-36 md:h-20 md:w-56 lg:h-16 lg:w-40 xl:h-20 xl:w-48 2xl:h-24 2xl:w-64 drop-shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
                        <Image 
                          src={company.logo} 
                          alt={`${company.name} logo`} 
                          fill 
                          className="object-contain object-left lg:object-right" 
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* Spacer at the end */}
          <div className="w-[10vw] md:w-[20vw] shrink-0"></div>
        </div>
      </div>
    </section>
  );
}
