"use client";

import { Users, Building, Award, Globe, Presentation } from "lucide-react";

export default function Achievements() {
  return (
    <section className="w-full bg-[#FAF8F5] py-8 lg:py-14 xl:py-16 2xl:py-20 overflow-hidden">
      <div className="max-w-[1700px] w-full mx-auto px-6 lg:px-10 xl:px-12 2xl:px-16 flex flex-col lg:flex-row items-center gap-14 lg:gap-0">
        
        {/* Left Side: Title & Description */}
        <div className="w-full lg:w-[34%] xl:w-[32%] 2xl:w-[30%] flex flex-col lg:pr-8 xl:pr-10 2xl:pr-12 lg:border-r border-neutral-200 shrink-0">
          <span className="font-courier text-xs md:text-sm font-semibold text-neutral-500 tracking-[0.2em] uppercase mb-4 lg:mb-3 2xl:mb-4">
            Our Impact
          </span>
          <h2 className="font-helvetica text-3xl sm:text-4xl lg:text-[clamp(22px,1.95vw,32px)] 2xl:text-[40px] font-bold text-[#18181b] tracking-tight leading-[1.08] 2xl:leading-[1.05] uppercase mb-4 lg:mb-3 2xl:mb-4">
            <span className="lg:whitespace-nowrap">Two Decades Of</span><br />
            <span className="lg:whitespace-nowrap">Impact And Trust</span>
          </h2>
          <p className="font-helvetica text-[15px] lg:text-[clamp(13px,0.95vw,15px)] 2xl:text-base text-neutral-500 font-normal leading-relaxed max-w-sm">
            Numbers that reflect our commitment to<br className="hidden lg:block" />
            transforming lives, leaders, and organizations.
          </p>
        </div>

        {/* Right Side: 5 Stats */}
        <div className="w-full lg:w-[66%] xl:w-[68%] 2xl:w-[70%] flex-1 pb-6 lg:pb-0 mt-8 lg:mt-0">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row lg:items-start lg:w-full lg:justify-between h-full gap-y-12 gap-x-4 lg:gap-y-0 lg:gap-x-0">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center justify-center w-full lg:w-1/5 px-2 lg:px-2.5 xl:px-4 2xl:px-6 lg:border-r border-neutral-200 h-full">
              <div className="w-14 h-14 lg:w-12 lg:h-12 xl:w-[52px] xl:h-[52px] 2xl:w-[60px] 2xl:h-[60px] rounded-full bg-black/5 flex items-center justify-center mb-4 lg:mb-3 2xl:mb-4">
                <Users className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 text-neutral-800" strokeWidth={1.5} />
              </div>
              <span className="font-helvetica text-3xl lg:text-[clamp(20px,1.7vw,28px)] 2xl:text-4xl font-bold text-[#18181b] tracking-tight mb-2 whitespace-nowrap">10,000+</span>
              <span className="font-helvetica text-sm lg:text-[12px] xl:text-[13px] 2xl:text-[15px] text-neutral-500 font-normal text-center leading-snug">Entrepreneurs<br />Mentored</span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center justify-center w-full lg:w-1/5 px-2 lg:px-2.5 xl:px-4 2xl:px-6 lg:border-r border-neutral-200 h-full">
              <div className="w-14 h-14 lg:w-12 lg:h-12 xl:w-[52px] xl:h-[52px] 2xl:w-[60px] 2xl:h-[60px] rounded-full bg-black/5 flex items-center justify-center mb-4 lg:mb-3 2xl:mb-4">
                <Building className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 text-neutral-800" strokeWidth={1.5} />
              </div>
              <span className="font-helvetica text-3xl lg:text-[clamp(20px,1.7vw,28px)] 2xl:text-4xl font-bold text-[#18181b] tracking-tight mb-2 whitespace-nowrap">1,000+</span>
              <span className="font-helvetica text-sm lg:text-[12px] xl:text-[13px] 2xl:text-[15px] text-neutral-500 font-normal text-center leading-snug">Organizations<br />Coached</span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center justify-center w-full lg:w-1/5 px-2 lg:px-2.5 xl:px-4 2xl:px-6 lg:border-r border-neutral-200 h-full">
              <div className="w-14 h-14 lg:w-12 lg:h-12 xl:w-[52px] xl:h-[52px] 2xl:w-[60px] 2xl:h-[60px] rounded-full bg-black/5 flex items-center justify-center mb-4 lg:mb-3 2xl:mb-4">
                <Award className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 text-neutral-800" strokeWidth={1.5} />
              </div>
              <span className="font-helvetica text-3xl lg:text-[clamp(20px,1.7vw,28px)] 2xl:text-4xl font-bold text-[#18181b] tracking-tight mb-2 whitespace-nowrap">20+</span>
              <span className="font-helvetica text-sm lg:text-[12px] xl:text-[13px] 2xl:text-[15px] text-neutral-500 font-normal text-center leading-snug">Years of<br />Experience</span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center justify-center w-full lg:w-1/5 px-2 lg:px-2.5 xl:px-4 2xl:px-6 lg:border-r border-neutral-200 h-full">
              <div className="w-14 h-14 lg:w-12 lg:h-12 xl:w-[52px] xl:h-[52px] 2xl:w-[60px] 2xl:h-[60px] rounded-full bg-black/5 flex items-center justify-center mb-4 lg:mb-3 2xl:mb-4">
                <Globe className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 text-neutral-800" strokeWidth={1.5} />
              </div>
              <span className="font-helvetica text-3xl lg:text-[clamp(20px,1.7vw,28px)] 2xl:text-4xl font-bold text-[#18181b] tracking-tight mb-2 whitespace-nowrap">200+</span>
              <span className="font-helvetica text-sm lg:text-[12px] xl:text-[13px] 2xl:text-[15px] text-neutral-500 font-normal text-center leading-snug">Global Brands<br />Supported</span>
            </div>

            {/* Stat 5 */}
            <div className="flex flex-col items-center justify-center w-full lg:w-1/5 px-2 lg:px-2.5 xl:px-4 2xl:px-6 h-full col-span-2 md:col-span-1">
              <div className="w-14 h-14 lg:w-12 lg:h-12 xl:w-[52px] xl:h-[52px] 2xl:w-[60px] 2xl:h-[60px] rounded-full bg-black/5 flex items-center justify-center mb-4 lg:mb-3 2xl:mb-4">
                <Presentation className="w-6 h-6 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 text-neutral-800" strokeWidth={1.5} />
              </div>
              <span className="font-helvetica text-3xl lg:text-[clamp(20px,1.7vw,28px)] 2xl:text-4xl font-bold text-[#18181b] tracking-tight mb-2 whitespace-nowrap">1,500+</span>
              <span className="font-helvetica text-sm lg:text-[12px] xl:text-[13px] 2xl:text-[15px] text-neutral-500 font-normal text-center leading-snug">Leadership Programs<br />Delivered</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
