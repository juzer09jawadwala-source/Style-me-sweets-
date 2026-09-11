"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Overlay children read the sequence's own 0→1 progress from here, so headline
 * timings stay locked to the frames no matter how long the rest of the page is.
 */
const SequenceProgressContext = createContext<MotionValue<number> | null>(null);

export function useSequenceProgress() {
  const value = useContext(SequenceProgressContext);
  if (!value)
    throw new Error("useSequenceProgress must be used inside <ScrollSequence>");
  return value;
}

type Props = {
  frameCount: number;
  /** Returns the URL for frame `i` (0-indexed). */
  src: (i: number) => string;
  /** How tall the scroll runway is. 300 = 300vh, i.e. 2 extra viewports of scrub. */
  heightVh?: number;
  className?: string;
  /** Overlay content, pinned on top of the canvas. */
  children?: React.ReactNode;
};

/**
 * Scroll-linked image sequence on an HTML5 canvas.
 *
 * Why canvas instead of stacked <img> or a <video>: we get one composited layer,
 * no per-frame layout, no decode jank from swapping DOM nodes, and frame-exact
 * scrubbing that a <video> can't guarantee across browsers.
 *
 * Frames are decoded up-front and drawn inside a rAF, so scroll events never
 * touch the paint path directly.
 */
export default function ScrollSequence({
  frameCount,
  src,
  heightVh = 320,
  className,
  children,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const rafRef = useRef<number | null>(null);
  const pendingFrame = useRef(0);
  const drawnFrame = useRef(-1);

  const [progressLoaded, setProgressLoaded] = useState(0);
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  const frame = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  /* ---------------------------------------------------------------- preload */
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    let errored = 0;
    const images: HTMLImageElement[] = new Array(frameCount);

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.decoding = "async";
      img.src = src(i);
      img.onload = () => {
        if (cancelled) return;
        loaded += 1;
        setProgressLoaded(loaded / frameCount);
        // Paint as soon as the first frame lands so the hero is never blank.
        if (i === 0) requestDraw(0);
      };
      img.onerror = () => {
        if (cancelled) return;
        errored += 1;
        // If nothing at all resolves, fall back to the CSS hero.
        if (errored >= Math.min(3, frameCount)) setFailed(true);
      };
      images[i] = img;
    }

    imagesRef.current = images;

    return () => {
      cancelled = true;
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount]);

  /* ------------------------------------------------------------------- draw */
  function paint(index: number) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const { width: cw, height: ch } = canvas;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;

    ctx.fillStyle = "#0B0706";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    drawnFrame.current = index;
  }

  function requestDraw(index: number) {
    pendingFrame.current = index;

    // Hidden tabs never run rAF. Without this the scheduled-flag would latch and
    // the hero would still be blank when the visitor comes back to the tab.
    if (typeof document !== "undefined" && document.hidden) {
      paint(index);
      return;
    }

    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      paint(pendingFrame.current);
    });
  }

  useMotionValueEvent(frame, "change", (value) => {
    const index = Math.min(frameCount - 1, Math.max(0, Math.round(value)));
    if (index === drawnFrame.current) return;
    requestDraw(index);
  });

  /* ----------------------------------------------------------------- resize */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      // Force a repaint at the current frame after the buffer is resized.
      const current = drawnFrame.current;
      drawnFrame.current = -1;
      paint(Math.max(0, current));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Coming back to a backgrounded tab: drop any stale rAF handle and repaint.
    const onVisibility = () => {
      if (document.hidden) return;
      rafRef.current = null;
      const current = drawnFrame.current;
      drawnFrame.current = -1;
      paint(Math.max(0, current));
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      ref={wrapRef}
      className={className}
      style={{ height: `${heightVh}vh` }}
      aria-label="Brownie showcase"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink grain">
        {failed ? (
          /* No frames on disk yet — a warm baked gradient stands in for them. */
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 35%, #6B3C1E 0%, #2B1A12 45%, #0B0706 100%)",
            }}
          />
        ) : (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            aria-hidden
          />
        )}

        {/* Vignette + bottom fade so overlay type always has contrast. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0
                     bg-[radial-gradient(120%_80%_at_50%_40%,transparent_35%,rgba(11,7,6,0.75)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56
                     bg-gradient-to-t from-ink via-ink/70 to-transparent"
        />

        {/* Preload meter — a premium site never shows a half-loaded canvas silently. */}
        {!failed && progressLoaded < 1 && (
          <div className="pointer-events-none absolute bottom-8 left-1/2 z-20 w-40 -translate-x-1/2">
            <div className="h-px w-full bg-cream-100/15">
              <div
                className="h-px bg-gold-500 transition-[width] duration-200"
                style={{ width: `${Math.round(progressLoaded * 100)}%` }}
              />
            </div>
          </div>
        )}

        <SequenceProgressContext.Provider value={scrollYProgress}>
          <div className="relative z-10 h-full">{children}</div>
        </SequenceProgressContext.Provider>
      </div>
    </section>
  );
}
