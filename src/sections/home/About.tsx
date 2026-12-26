"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  // Track the scroll position relative to the heading section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isMobile ? ["start 1.1", "start -0.1"] : ["start 0.95", "center 0.3"],
  });

  // Create staggered animations for the main heading
  const y1 = useTransform(scrollYProgress, [0, 0.5], ["100%", "0%"]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.65], ["100%", "0%"]);
  const y3 = useTransform(scrollYProgress, [0.3, 0.8], ["100%", "0%"]);

  const opacity1 = useTransform(scrollYProgress, [0, 0.4], [0, 0.8]);
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.55], [0, 0.7]);
  const opacity3 = useTransform(scrollYProgress, [0.3, 0.7], [0, 0.6]);

  const textLines = [
    { text: "Transforming People.", indent: "ml-0", y: y1, opacity: opacity1 },
    { text: "Developing Leaders.", indent: "ml-0", y: y2, opacity: opacity2 },
    { text: "Building Purpose.", indent: "ml-0", y: y3, opacity: opacity3 },
  ];

  // Track the scroll position for the lower row (parallax)
  const { scrollYProgress: rowProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  // Person moves down slowly (classic parallax depth)
  const personParallax = useTransform(rowProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section id="about" ref={containerRef} className="bg-[#FAF8F5] text-zinc-950 py-16 md:py-32 lg:py-20 xl:py-24 2xl:py-32 px-6 md:px-12 lg:px-14 xl:px-16 2xl:px-24 min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="max-w-[100rem] mx-auto w-full">
        <h2 className="text-xs md:text-base lg:text-xs xl:text-sm 2xl:text-base font-bold tracking-[0.2em] md:tracking-[0.3em] text-zinc-400 mb-16 lg:mb-8 xl:mb-10 2xl:mb-16 uppercase">
          About Dr. Abdussalam Omar
        </h2>

        <div className="mb-8 md:mb-16 lg:mb-10 xl:mb-12 2xl:mb-16 border-b border-black/10 pb-8 lg:pb-6 xl:pb-7 2xl:pb-8">
          {textLines.map((line, index) => (
            <div key={index} className={`overflow-hidden ${line.indent}`}>
              <motion.h3
                style={{ y: line.y, opacity: line.opacity }}
                className="font-helvetica text-[7vw] sm:text-[6.5vw] md:text-[6vw] lg:text-[clamp(36px,3.8vw,64px)] 2xl:text-[90px] font-bold uppercase tracking-normal leading-[0.95] 2xl:leading-[0.9] text-[#111] whitespace-nowrap"
              >
                {line.text}
              </motion.h3>
            </div>
          ))}
        </div>

        <div ref={rowRef} className="flex flex-col lg:flex-row gap-12 lg:gap-10 xl:gap-12 2xl:gap-16 items-center mt-6 lg:mt-4 2xl:mt-6">
          {/* Content with staggered reveal animations */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6 z-10 relative">
            {/* Anchor Heading & Micro Decoration */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-3 mb-2 md:mb-4 font-courier text-[11px] md:text-[13px] text-zinc-500 tracking-widest uppercase font-bold"
            >
              <div className="w-2.5 h-2.5 bg-[#CD1D1D]"></div>
              <div>AUTHORIZATION / BIO_DATA</div>
            </motion.div>
            
            <div className="border-l-[3px] border-[#CD1D1D] pl-5 md:pl-8 flex flex-col gap-4 md:gap-6">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
                className="text-base sm:text-lg md:text-xl lg:text-[clamp(14px,1.05vw,16.5px)] 2xl:text-xl font-helvetica font-normal text-zinc-600 leading-relaxed"
              >
                For over 20 years, Dr. Abdussalam Omar has helped entrepreneurs, executives, and organizations unlock their full potential through leadership coaching, human transformation, branding, and strategic business development.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
                style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
                className="text-lg sm:text-xl md:text-2xl lg:text-[clamp(17px,1.35vw,21px)] 2xl:text-2xl font-normal italic text-[#111] leading-snug mt-2 md:mt-4 lg:mt-2 2xl:mt-4"
              >
                "His philosophy is simple: transform people first, and lasting success will follow."
              </motion.p>

              {/* Signature Image */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
                className="mt-2 md:mt-4"
              >
                <img 
                  src="/images/home/sign.png" 
                  alt="Dr. Abdussalam Omar Signature"
                  className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto object-contain opacity-80 mix-blend-darken" 
                />
              </motion.div>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-3 2xl:gap-4 mt-6 md:mt-8 w-full"
            >
              {/* Primary Button */}
              <Link href="/about" className="bg-[#111] text-white px-6 py-3 md:px-7 md:py-3.5 lg:px-5 lg:py-3 xl:px-6 xl:py-3.5 2xl:px-7 2xl:py-3.5 rounded-xl shadow-md lg:hover:bg-[#CD1D1D] lg:hover:shadow-xl lg:hover:-translate-y-0.5 transition-all font-helvetica font-bold uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-xs xl:text-sm 2xl:text-base leading-none flex items-center justify-center whitespace-nowrap shrink-0 w-full sm:w-auto">
                EXPLORE JOURNEY
                <svg className="w-4 h-4 ml-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>

              {/* Secondary Button */}
              <Link href="/contact" className="bg-transparent border-2 border-[#111] text-[#111] px-6 py-3 md:px-7 md:py-3.5 lg:px-5 lg:py-3 xl:px-6 xl:py-3.5 2xl:px-7 2xl:py-3.5 rounded-xl lg:hover:bg-black/5 lg:hover:-translate-y-0.5 transition-all font-helvetica font-bold uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-xs xl:text-sm 2xl:text-base leading-none flex items-center justify-center whitespace-nowrap shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
                BOOK CONSULTATION
              </Link>
            </motion.div>
          </div>

          {/* Image Area with Parallax and Reveal */}
          <div className="w-full lg:w-1/2 relative flex justify-center items-end min-h-[350px] sm:min-h-[500px] lg:min-h-[500px] xl:min-h-[560px] 2xl:min-h-[950px] mt-8 lg:-mt-20 xl:-mt-28 2xl:-mt-96">
            
            {/* Person Container (Portrait fades up) */}
            <motion.div 
              style={{ y: personParallax }}
              className="relative z-10 flex flex-col items-center w-[95%] sm:w-[80%] lg:w-[70%] xl:w-[72%] 2xl:w-[75%] translate-y-4 lg:translate-y-4 2xl:translate-y-12 mb-0 sm:mb-4 lg:mb-4 2xl:mb-10"
            >
              <img 
                src="/images/home/dr_line2.png" 
                alt="Dr. Abdussalam Omar"
                className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] contrast-[1.1] saturate-[1.1] [mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]" 
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
