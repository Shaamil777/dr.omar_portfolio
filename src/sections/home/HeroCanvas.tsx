"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export const FRAME_COUNT = 192;

export interface HeroCanvasHandle {
  renderFrame: (position: number) => void;
}

const HeroCanvas = forwardRef<HeroCanvasHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const position = useRef(0);
  const repaint = useRef<() => void>(() => {});

  useImperativeHandle(ref, () => ({
    renderFrame(value) {
      position.current = Math.max(0, Math.min(FRAME_COUNT - 1, value));
      repaint.current();
    },
  }), []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const frames = new Map<number, HTMLImageElement>();
    const pending = new Set(Array.from({ length: FRAME_COUNT }, (_, i) => i));
    let disposed = false;
    let last = -1;
    let lastMix = -1;
    let animation = 0;

    function draw() {
      animation = 0;
      if (!canvas || !ctx || !frames.size) return;
      const target = position.current;
      const base = Math.floor(target);
      let index = base;
      if (!frames.has(index)) {
        for (const i of frames.keys()) {
          if (!frames.has(index) || Math.abs(i - target) < Math.abs(index - target)) index = i;
        }
      }
      const image = frames.get(index);
      if (!image) return;
      const next = frames.get(index + 1);
      const mix = next && index === base ? target - base : 0;
      if (last === index && lastMix === mix) return;
      last = index;
      lastMix = mix;

      const scale = Math.max(canvas.width / image.naturalWidth, canvas.height / image.naturalHeight);
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      // Keep the portrait in view on narrow screens.
      const x = (canvas.width - w) * 0.63;
      const y = (canvas.height - h) * 0.06;
      ctx.drawImage(image, x, y, w, h);
      if (next && mix > 0) {
        ctx.globalAlpha = mix;
        ctx.drawImage(next, x, y, w, h);
        ctx.globalAlpha = 1;
      }
    }

    repaint.current = () => {
      if (!animation) animation = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(() => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio, 1280 / width, 720 / height);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      last = -1;
      draw();
    });
    resize.observe(canvas);

    // Each available worker picks the frame nearest the latest scroll position.
    async function load(first?: number) {
      while (!disposed && pending.size) {
        const target = position.current;
        let index = -1;
        for (const i of pending) {
          if (index < 0 || Math.abs(i - target) < Math.abs(index - target)) index = i;
        }
        if (first !== undefined && pending.has(first)) index = first;
        first = undefined;
        pending.delete(index);
        const image = new Image();
        image.decoding = "async";
        image.src = `/hero/scroll-${index + 1}.webp`;
        try {
          await image.decode();
        } catch {
          continue; // The closest available frame fills any gap.
        }
        if (disposed) return;
        frames.set(index, image);
        if (index === 0 || Math.abs(index - position.current) <= 1) repaint.current();
      }
    }

    // Have both endpoints ready even when the visitor scrolls quickly.
    void load(0);
    void load(FRAME_COUNT - 1);
    void load();
    void load();
    return () => {
      disposed = true;
      resize.disconnect();
      cancelAnimationFrame(animation);
      repaint.current = () => {};
      frames.clear();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
});

HeroCanvas.displayName = "HeroCanvas";
export default HeroCanvas;
