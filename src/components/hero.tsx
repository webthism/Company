"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { button, cn } from "@/lib/utils";
import { EASE, MaskReveal } from "@/components/ui/reveal";

// WebGL is desktop-only: loaded on demand so phones never download three.js.
const HeroScene = dynamic(() => import("@/components/hero-scene"), { ssr: false });

/** Flat cap for phones and reduced-motion users. */
const CapFallback = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 160" className={className} aria-hidden>
    <path d="M58 72v34c0 14 19 24 42 24s42-10 42-24V72" fill="#1d2b55" />
    <path d="M100 30 190 66 100 102 10 66Z" fill="#0b1633" />
    <path d="M100 66 168 76v38" stroke="#ffd02f" strokeWidth="3" fill="none" />
    <path d="M161 114h14l-3 20h-8Z" fill="#ffd02f" />
    <circle cx="100" cy="66" r="5" fill="#ffd02f" />
  </svg>
);

export const Hero = ({ ready }: { ready: boolean }) => {
  const ref = useRef<HTMLElement>(null);
  const [webgl, setWebgl] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setWebgl(desktop && !reduced);
  }, []);

  const fadeIn = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section ref={ref} className="relative min-h-[100svh] flex flex-col bg-white border-b border-ink/10">
      <motion.div
        style={{ opacity, y }}
        className="relative flex-1 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16 md:pb-20 grid md:grid-cols-[1.25fr_1fr] items-center gap-8"
      >
        <div>
          <CapFallback className="md:hidden w-20 mb-8" />

          <MaskReveal
            as="h1"
            play={ready}
            delay={0.1}
            className="font-heading font-extrabold tracking-[-0.03em] leading-[0.98] text-ink text-[2.6rem] sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
            lines={["More admissions.", "Fewer unpaid fees.", "Less time on the phone."]}
          />

          <motion.p {...fadeIn(0.55)} className="mt-8 max-w-[34rem] text-lg text-ink/75 leading-relaxed">
            We build your institute&apos;s website, answer admission enquiries on WhatsApp day and night, and send fee
            reminders to parents for you. You get back to teaching.
          </motion.p>

          <motion.div {...fadeIn(0.7)} className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <a
              href="#enquiry"
              className={cn(button, "h-14 px-8 rounded-lg font-heading font-bold text-base bg-ink text-white hover:bg-ink-soft transition-colors")}
            >
              Send an enquiry
            </a>
            <a
              href="#demo"
              className="self-start sm:self-auto font-heading font-semibold text-ink underline decoration-marker decoration-[5px] underline-offset-[5px] hover:decoration-ink transition-colors"
            >
              See how it works
            </a>
          </motion.div>

          <motion.p {...fadeIn(0.85)} className="mt-14 max-w-md border-t border-ink/10 pt-5 text-sm text-ink/65 leading-relaxed">
            For JEE and NEET coaching, board-class tuition, foundation batches, and spoken English and computer institutes.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="relative hidden md:block h-[34rem] lg:h-[40rem]"
          aria-hidden
        >
          {webgl ? (
            <HeroScene />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <CapFallback className="w-4/5" />
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};
