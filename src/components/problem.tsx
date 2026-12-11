"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const LINES = [
  "A parent messages you about admission.",
  "Nobody replies. You're asleep.",
  "By morning, they've joined someone else.",
];

// Words light up one by one between 30% and 90% of the pinned scroll.
let counter = 0;
const WORDS = LINES.map((line) => line.split(" ").map((word) => ({ word, n: counter++ })));
const TOTAL = counter;

// Clock runs 9:00 PM → 11:47 PM over the first 30% of the pin.
const START_MIN = 21 * 60;
const END_MIN = 23 * 60 + 47;
const formatClock = (m: number) => {
  const mins = Math.round(m);
  return `${Math.floor(mins / 60) - 12}:${String(mins % 60).padStart(2, "0")}`;
};

export const Problem = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const minutes = useTransform(scrollYProgress, [0, 0.3], [START_MIN, END_MIN], { clamp: true });
  const clockText = useTransform(minutes, formatClock);
  const [lit, setLit] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setLit(Math.round(Math.min(Math.max((v - 0.3) / 0.6, 0), 1) * TOTAL))
  );

  return (
    <section id="problem" ref={ref} className={cn("relative bg-white", !reduced && "h-[260vh]")}>
      <div className={cn("flex items-center px-5 sm:px-8", reduced ? "py-24" : "sticky top-0 h-[100svh]")}>
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_1.2fr] gap-8 md:gap-10 lg:gap-16 items-center">
          <div>
            <p className="flex flex-wrap items-baseline gap-x-3 font-heading font-bold leading-none text-ink [font-stretch:75%]">
              <motion.span className="text-[5.5rem] min-[380px]:text-[7rem] sm:text-[9rem] lg:text-[9.5rem] xl:text-[11.5rem] tracking-[-0.03em] tabular-nums">
                {reduced ? formatClock(END_MIN) : clockText}
              </motion.span>
              <span className="marked text-3xl sm:text-5xl">PM</span>
            </p>
            <p className="mt-4 max-w-xs text-ink/70 text-lg">When parents finally get time to ask about admission.</p>
          </div>

          <div className="flex flex-col gap-6 md:gap-8">
            {WORDS.map((line, li) => (
              <p key={li} className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold leading-snug tracking-[-0.01em] text-ink">
                {line.map(({ word, n }) => (
                  <span key={n} className={cn("transition-opacity duration-300", !reduced && n >= lit && "opacity-15")}>
                    {word}{" "}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const PAINS = [
  {
    tag: "Late-night enquiries",
    now: "A parent asks about fees at 11 PM. By morning, they've paid the institute down the road.",
    fix: "Your WhatsApp assistant replies in seconds and collects the student's name, class and phone.",
  },
  {
    tag: "Admission season",
    now: "March to June, the phone never stops. Leads get lost in chats, notebooks and memory.",
    fix: "Every enquiry lands in one Google Sheet on your phone, with an alert for each new lead.",
  },
  {
    tag: "Fee chasing",
    now: "Calling parents every month. “Next week, sir.” Money stuck for months.",
    fix: "WhatsApp reminders go out on their own: 3 days before, on the due date, and when overdue.",
  },
  {
    tag: "Parents calling all day",
    now: "Questions about attendance, marks and batch timings eat your staff's whole day.",
    fix: "Parents see attendance, marks and fees in their own login. Absences reach them the same day.",
  },
  {
    tag: "Results on pamphlets",
    now: "Your toppers are printed on a flyer that's in the bin by Monday.",
    fix: "A results page on your website that stays up year after year.",
  },
  {
    tag: "Invisible on Google",
    now: "Search “coaching near me” and a weaker institute shows up first.",
    fix: "Google Business Profile and local SEO for your city and courses.",
  },
  {
    tag: "Blind ad spend",
    now: "Pamphlets, newspaper ads, banners. Which one actually brought an admission?",
    fix: "A monthly report of every new enquiry and where it came from.",
  },
];

export const PainGrid = () => (
  <section className="relative bg-white px-5 sm:px-8 pb-24 md:pb-36">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6 lg:gap-16 items-end mb-12 md:mb-16">
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
          Sound familiar?
        </h2>
        <p className="text-lg text-ink/70 max-w-xl">
          Seven everyday problems that quietly cost institutes admissions and fees, and what changes once they&apos;re fixed.
        </p>
      </div>

      {/* Column headings (desktop) */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-[14rem_1fr_1fr] gap-8 lg:gap-10 border-b-2 border-ink pb-3 text-sm font-semibold text-ink/70">
        <span className="hidden lg:block" />
        <span>What happens now</span>
        <span><span className="marked text-ink">With Webthism</span></span>
      </div>

      <div>
        {PAINS.map((p, i) => (
          <Reveal
            key={p.tag}
            y={12}
            delay={i * 0.04}
            className="grid md:grid-cols-2 lg:grid-cols-[14rem_1fr_1fr] gap-x-8 lg:gap-x-10 gap-y-2 border-b border-ink/10 py-6 md:py-7"
          >
            <h3 className="md:col-span-2 lg:col-span-1 font-heading text-lg font-bold text-ink">{p.tag}</h3>
            <p className="text-ink/70 leading-relaxed">{p.now}</p>
            <p className="text-ink leading-relaxed">
              <span className="md:hidden font-semibold"><span className="marked">With Webthism:</span> </span>
              {p.fix}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
