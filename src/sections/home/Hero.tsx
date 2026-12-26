"use client";

import { useEffect, useRef, useState } from "react";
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
    }, { rootMargin: "-68px 0px 0px 0px" });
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
      aria-label="Dr. Omar at a leadership event"
      className="relative w-full bg-black [--nav-height:63px] sm:[--nav-height:71px] md:[--nav-height:75px] lg:[--nav-height:68px]"
      style={{
        // The second half of the sticky area is shared with the About section.
        height: "calc(2 * (100svh - var(--nav-height, 68px)))",
        marginBottom: "calc(var(--nav-height, 68px) - 100svh)",
      }}
    >
      <div
        className="sticky w-full"
        style={{
          top: "var(--nav-height, 68px)",
          height: "calc(100svh - var(--nav-height, 68px))",
        }}
      >
        <video
          ref={player}
          poster="/hero-scroll.webp"
          autoPlay
          muted={muted}
          loop
          playsInline
          disablePictureInPicture
          className="block h-full w-full object-cover"
        >
          <source src="/hero-event.webm" type="video/webm" />
          <source src="/hero-event.mp4" type="video/mp4" />
        </video>
      </div>
      <div
        ref={controls}
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{ height: "calc(100svh - var(--nav-height, 68px))" }}
      >
        <button
          type="button"
          aria-label={muted ? "Unmute video" : "Mute video"}
          onClick={toggleSound}
          className="pointer-events-auto absolute bottom-5 right-5 md:bottom-8 md:right-8 grid size-11 place-items-center rounded-full border border-white/50 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {muted ? <VolumeX size={19} aria-hidden /> : <Volume2 size={19} aria-hidden />}
        </button>
      </div>
    </section>
  );
}
