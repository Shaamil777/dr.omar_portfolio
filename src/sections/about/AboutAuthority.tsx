"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Award, Brain, HeartHandshake, Briefcase, Globe, Trophy, GraduationCap, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function AboutAuthority() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAllCredentials, setShowAllCredentials] = useState(false);
  const [showAllExpertise, setShowAllExpertise] = useState(false);

  const credentials = [
    { text: "ICF Accredited Leadership & Executive Coach", Icon: Award },
    { text: "ABNLP Certified NLP Trainer by the Tad James Company, USA", Icon: Brain },
    { text: "Emotional Intelligence Coach & Executive Coach", Icon: HeartHandshake },
    { text: "Business Leadership Coach & CBT Coach", Icon: Briefcase },
    { text: "International Corporate Trainer", Icon: Globe },
    { text: "Top 10 NLP Consultants — CEO Insights 2020", Icon: Trophy },
    { text: "Former Faculty & Head of Faculty Development, King Saud University", Icon: GraduationCap },
    { text: "Pioneering Member, India's 108 Emergency Response Service (PPP Model)", Icon: ShieldCheck },
  ];

  const expertise = [
    "Holistic Human Healing & Personal Transformation",
    "Emotional Intelligence & Self Leadership",
    "Leadership & Executive Coaching",
    "Relationship Coaching & Family Development",
    "Business Leadership & Organizational Development",
    "Branding, Positioning & Business Identity",
    "Startup Mentoring & Entrepreneurship",
    "Strategic Business Growth & Systems Development",
    "Purpose Discovery & Life Coaching",
    "Peak Performance & Habit Transformation",
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".auth-element",
        { y: 50, opacity: 0 },
        { 
          y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "expo.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white text-[#0a0a0a] relative z-10  overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[#CD1D1D]/5 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      {/* Top Header & Visual Section - Full Right Bleed */}
      <div className="relative w-full">
        <div className="container mx-auto px-6 lg:px-12 max-w-[100rem] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 2xl:gap-20 items-stretch">
            {/* Left side text & credentials */}
            <div className="lg:col-span-7 flex flex-col justify-center auth-element py-20 md:py-32 lg:py-20 xl:py-24 2xl:py-32 lg:pr-12 xl:pr-14 2xl:pr-16 min-w-0">
              <h2 className="font-helvetica text-5xl md:text-7xl lg:text-[clamp(38px,4vw,72px)] 2xl:text-[clamp(76px,6.2vw,120px)] font-bold tracking-tighter leading-[0.9] 2xl:leading-[0.85] text-[#0a0a0a] uppercase mb-10 lg:mb-6 xl:mb-8 2xl:mb-10">
                Accredited<br />
                <span className="text-[#CD1D1D]">Authority</span>
              </h2>
              
              <div className="pl-5 border-l-[3px] border-[#CD1D1D] mb-16 lg:mb-10 xl:mb-12 2xl:mb-16 max-w-2xl">
                <p className="font-helvetica text-lg md:text-[22px] lg:text-[clamp(15px,1.15vw,19px)] 2xl:text-[22px] text-[#0a0a0a]/80 leading-relaxed font-medium">
                  Dr. Abdussalam Omar's multidisciplinary background enables him to integrate medical science, psychology, coaching, leadership, branding, entrepreneurship, and holistic development into one comprehensive transformation methodology.
                </p>
              </div>

              <div className="w-full">
                <span className="font-courier text-xs md:text-sm uppercase tracking-[0.25em] text-[#0a0a0a]/40 font-bold mb-8 lg:mb-5 2xl:mb-8 block">
                  Select Credentials & Recognitions
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-8 2xl:gap-x-12 gap-y-6 lg:gap-y-4 2xl:gap-y-6 border-t border-black/10 pt-8 lg:pt-6 2xl:pt-8">
                  {credentials.map((cred, idx) => {
                    const IconComponent = cred.Icon;
                    return (
                      <div 
                        key={idx} 
                        className={`items-start gap-3.5 group ${!showAllCredentials && idx >= 2 ? 'hidden md:flex' : 'flex'}`}
                      >
                        <span className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg bg-[#CD1D1D]/10 text-[#CD1D1D] flex items-center justify-center transition-all duration-300 lg:group-hover:bg-[#CD1D1D] lg:group-hover:text-white">
                          <IconComponent className="w-3.5 h-3.5" strokeWidth={2} />
                        </span>
                        <span className="font-helvetica text-sm md:text-base lg:text-sm xl:text-[14.5px] 2xl:text-base font-medium text-[#0a0a0a]/80 leading-snug lg:group-hover:text-[#0a0a0a] transition-colors duration-300">
                          {cred.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
                
                {/* Mobile Show More Button */}
                {!showAllCredentials && credentials.length > 2 && (
                  <button 
                    onClick={() => setShowAllCredentials(true)}
                    className="md:hidden mt-8 text-xs font-courier uppercase tracking-[0.2em] text-[#CD1D1D] font-bold flex items-center gap-2 lg:hover:opacity-80 transition-opacity"
                  >
                    <span>+ SHOW ALL CREDENTIALS</span>
                  </button>
                )}
              </div>
            </div>

            {/* Placeholder to keep grid layout intact while image breaks out */}
            <div className="hidden lg:block lg:col-span-5" />
          </div>
        </div>

        {/* Right side Image (Bleeds to the right edge and touches top/bottom) */}
        <div className="auth-element relative w-full h-[500px] lg:absolute lg:top-0 lg:right-0 lg:w-[40%] xl:w-[41%] 2xl:w-[45%] lg:h-full z-0">
          <Image 
            src="/images/about/DSC06856.jpg"
            alt="Dr. Abdussalam Omar Authority"
            fill
            className="object-cover object-[center_30%] grayscale lg:hover:grayscale-0 transition-all duration-1000 shadow-2xl"
          />
          {/* Subtle Left Border Overlay for separation */}
          <div className="absolute inset-0 lg:border-l border-black/10 pointer-events-none" />
        </div>
      </div>

    </section>
  );
}
