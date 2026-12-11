"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";

// Screenshots start fanned out in 3D and swing flat as they scroll through.
const SHOTS = [
  { src: "/IMG_20260708_142045.jpg", tilt: -6, turn: 28, drift: 60 },
  { src: "/IMG_20260708_142108.jpg", tilt: 4, turn: 0, drift: -40 },
  { src: "/IMG_20260708_142136.jpg", tilt: -3, turn: -28, drift: 90 },
];

const VIDEOS = ["/proof-mahesh-DeKnlCIb.mp4", "/yash-testimonial.mp4"];

// Sample layout only: shows what a client's results page looks like.
const TOPPERS = [
  { initials: "AS", score: "98.4%", exam: "Class 12 · CBSE" },
  { initials: "RK", score: "AIR 1,284", exam: "JEE Main" },
  { initials: "NP", score: "682/720", exam: "NEET" },
  { initials: "VM", score: "97.2%", exam: "Class 10 · ICSE" },
];

function Shot({ src, tilt, turn, drift }: (typeof SHOTS)[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [tilt, tilt / 3, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 0.55], [turn, 0], { clamp: true });

  return (
    <motion.div
      ref={ref}
      style={{ y, rotate, rotateY }}
      className="overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_24px_50px_rgba(11,22,51,0.12)]"
    >
      <img src={src} alt="Client message about working with Webthism" className="w-full h-auto object-cover" />
    </motion.div>
  );
}

export const TestimonialSection = () => {
  return (
    <section className="relative w-full bg-surface py-24 md:py-32 px-5 sm:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 max-w-2xl">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
            What clients say about working with us.
          </h2>
          <p className="mt-5 text-ink/70 text-lg">Messages and videos from business owners we&apos;ve built for.</p>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6 md:gap-10 items-start mb-24 md:mb-32 max-w-sm sm:max-w-none mx-auto [perspective:1400px]">
          {SHOTS.map((shot) => (
            <Shot key={shot.src} {...shot} />
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-10 mb-28 md:mb-40">
          {VIDEOS.map((src, i) => (
            <Reveal key={src} delay={i * 0.15}>
              <div className="rounded-2xl border border-ink/10 bg-white p-2 shadow-[0_24px_50px_rgba(11,22,51,0.1)]">
                <div className="overflow-hidden rounded-xl bg-black flex justify-center items-center h-[60vh] max-h-[34rem] max-w-full">
                  <video src={src} controls className="h-full w-auto max-w-full object-contain" preload="metadata" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Results wall preview */}
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] leading-[1.05] text-ink">
              Your toppers deserve more than a pamphlet.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-ink/70 leading-relaxed">
              Every institute we build gets a results page: photos, scores and ranks that stay online year after year.
              Parents check it before they call.
            </p>
          </div>

          <div className="relative [perspective:1200px]">
            <p className="mb-3 text-right text-sm text-ink/60">Sample layout</p>
            <div className="grid grid-cols-2 gap-4">
              {TOPPERS.map((t, i) => (
                <motion.div
                  key={t.initials}
                  initial={{ opacity: 0, rotateX: -60, y: 40 }}
                  whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="origin-bottom rounded-xl border border-ink/10 bg-white p-4 sm:p-5 text-center shadow-[0_12px_30px_rgba(11,22,51,0.08)]"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ink font-heading font-bold text-white">
                    {t.initials}
                  </div>
                  <p className="mt-4 font-heading text-2xl font-bold text-ink tabular-nums [font-stretch:85%]">{t.score}</p>
                  <p className="text-sm text-ink/60">{t.exam}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
