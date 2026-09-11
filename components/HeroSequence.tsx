"use client";

import Link from "next/link";
import { motion, useTransform } from "framer-motion";

import ScrollSequence, { useSequenceProgress } from "./ScrollSequence";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The page's opening act: a 3.2-viewport scroll runway during which the canvas
 * scrubs the brownie sequence while three headlines hand off to one another.
 */
export default function HeroSequence() {
  return (
    <ScrollSequence
      frameCount={site.sequence.frameCount}
      src={(i) => site.sequence.path(i, site.sequence.ext)}
      heightVh={320}
      className="relative"
    >
      <HeroOverlay />
    </ScrollSequence>
  );
}

/** Rendered inside <ScrollSequence>, so it reads that section's own progress. */
function HeroOverlay() {
  const progress = useSequenceProgress();

  const c1 = useTransform(progress, [0, 0.16, 0.3], [1, 1, 0]);
  const c2 = useTransform(progress, [0.3, 0.42, 0.56, 0.66], [0, 1, 1, 0]);
  const c3 = useTransform(progress, [0.66, 0.78, 1], [0, 1, 1]);
  const hint = useTransform(progress, [0, 0.1], [1, 0]);

  // A faded-out chapter must not swallow clicks meant for the one on top.
  const p1 = useTransform(progress, (v) => (v < 0.28 ? "auto" : "none"));
  const p3 = useTransform(progress, (v) => (v > 0.7 ? "auto" : "none"));

  return (
    <div className="relative h-full">
      {/* Chapter 1 — the name */}
      <motion.div
        style={{ opacity: c1, pointerEvents: p1 }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="eyebrow"
        >
          Mumbai · Baked to order
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
          className="display mt-6 text-[clamp(3rem,11vw,9rem)] text-cream-50"
        >
          Brownie
          <span className="block italic text-gold-500">Atelier</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.75 }}
          className="mt-7 max-w-md text-sm leading-relaxed text-cream-100/65 sm:text-base"
        >
          Six brownies. One oven. Nothing sits on a shelf waiting for you —
          it&apos;s made the morning it reaches your door.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/menu" className="btn-gold">
            See the menu
          </Link>
          <Link href="/about" className="btn-ghost">
            Our story
          </Link>
        </motion.div>
      </motion.div>

      {/* Chapter 2 — the crumb */}
      <motion.div
        style={{ opacity: c2 }}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="eyebrow">Chapter 01</p>
        <p className="display mt-5 max-w-3xl text-[clamp(2rem,6.5vw,4.5rem)] text-cream-50">
          A crackle top thin enough to hear.
        </p>
      </motion.div>

      {/* Chapter 3 — the centre */}
      <motion.div
        style={{ opacity: c3, pointerEvents: p3 }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="eyebrow">Chapter 02</p>
        <p className="display mt-5 max-w-3xl text-[clamp(2rem,6.5vw,4.5rem)] text-cream-50">
          A centre that never quite sets.
        </p>
        <Link href="/menu" className="btn-gold mt-10">
          Build your box
        </Link>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: hint }}
        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <span className="text-[10px] uppercase tracking-widest2 text-cream-100/40">
          Scroll
        </span>
      </motion.div>
    </div>
  );
}
