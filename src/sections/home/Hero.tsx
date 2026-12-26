"use client";

import { useEffect, useRef, useState } from "react";
import HeroContent from "./HeroContent";
import { Volume2, VolumeX } from "lucide-react";

export default function Hero() {
  const player = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const controls = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = controls.current;
    if (!area) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && player.current) {
        player.current.muted = true;
        setMuted(true);
      }
    });
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  function toggleSound() {
    const video = player.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (video.paused) void video.play().catch(() => {
      video.muted = true;
      setMuted(true);
    });
  }

  return (
    <section
      aria-label="Dr. Abdussalam Omar at a leadership event"
      className="relative w-full bg-black"
      style={{ height: "200dvh", marginBottom: "-100dvh" }}
    >
      <div className="sticky top-0 w-full h-dvh">
        <video
          ref={player}
          poster="/hero-scroll.webp"
          autoPlay
          muted={muted}
          loop
          playsInline
          disablePictureInPicture
          className="block h-full w-full object-cover"
          style={{ opacity: 0.75 }}
        >
          <source src="/hero-event.webm" type="video/webm" />
          <source src="/hero-event.mp4" type="video/mp4" />
        </video>
        <HeroContent />
      </div>
      <div
        ref={controls}
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{ height: "100dvh" }}
      >
        <button
          type="button"
          aria-label={muted ? "Unmute video" : "Mute video"}
          onClick={toggleSound}
          className="pointer-events-auto absolute bottom-8 right-6 sm:bottom-14 sm:right-12 md:bottom-16 md:right-16 grid size-11 place-items-center rounded-full border border-white/50 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {muted ? <VolumeX size={19} aria-hidden /> : <Volume2 size={19} aria-hidden />}
        </button>
      </div>
    </section>
  );
}
