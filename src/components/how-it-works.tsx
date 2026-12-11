"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { cn } from "@/lib/utils";

const Row = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("flex items-center justify-between gap-3 rounded-lg border border-ink/10 bg-white px-4 py-3 text-sm", className)}>
    {children}
  </div>
);

const Status = ({ children, done }: { children: ReactNode; done?: boolean }) => (
  <span className={cn("shrink-0 rounded-md px-2 py-0.5 text-xs font-semibold", done ? "bg-ink text-white" : "bg-marker text-ink")}>
    {children}
  </span>
);

const Label = ({ children }: { children: ReactNode }) => <p className="mb-1 text-sm font-semibold text-ink/60">{children}</p>;

const PANELS = [
  {
    tag: "Get found",
    title: "The first institute parents find.",
    description: "A fast website with your courses, faculty and results, plus your Google Business Profile, so you show up for “coaching near me”.",
    visual: (
      <div className="w-full max-w-sm flex flex-col gap-3">
        <Row className="text-ink/60">coaching near me</Row>
        <div className="rounded-lg border-2 border-ink bg-white p-4">
          <p className="font-heading font-bold text-ink">Your Institute</p>
          <p className="mt-1 text-sm text-ink/70">
            <span className="text-ink">★★★★★</span> · Coaching centre · Open now
          </p>
          <div className="mt-3 flex gap-2 text-xs">
            {["Website", "Call", "Directions"].map((b) => (
              <span key={b} className="rounded-md border border-ink/15 px-3 py-1 text-ink/80">{b}</span>
            ))}
          </div>
        </div>
        <Row className="opacity-50"><span className="h-2 w-32 rounded bg-ink/15" /><span className="h-2 w-10 rounded bg-ink/15" /></Row>
      </div>
    ),
  },
  {
    tag: "Catch every enquiry",
    title: "Not one lead lost to a late reply.",
    description: "Your WhatsApp assistant answers parents day and night, books demo classes and saves every lead in one Google Sheet you can open on your phone.",
    visual: (
      <div className="w-full max-w-sm flex flex-col gap-2">
        <Label>Leads this week</Label>
        {[
          ["Aarav M.", "Class 10", "11:47 PM"],
          ["Sneha R.", "NEET", "7:02 AM"],
          ["Kabir S.", "Class 8", "Yesterday"],
          ["Diya P.", "JEE", "Yesterday"],
        ].map(([n, c, t]) => (
          <Row key={n}>
            <span className="font-medium text-ink">{n}</span>
            <span className="text-ink/60">{c}</span>
            <span className="text-ink/60 tabular-nums">{t}</span>
          </Row>
        ))}
      </div>
    ),
  },
  {
    tag: "Collect fees on time",
    title: "No more awkward fee calls.",
    description: "WhatsApp reminders go to parents 3 days before the due date, on the day and when it's overdue. You stop chasing. They pay.",
    visual: (
      <div className="w-full max-w-sm flex flex-col gap-2">
        <Label>Fees, January</Label>
        <Row><span className="text-ink">Riya K. · ₹3,500</span><Status done>Paid</Status></Row>
        <Row><span className="text-ink">Aarav M. · ₹3,500</span><Status done>Paid</Status></Row>
        <Row><span className="text-ink">Kabir S. · ₹3,500</span><Status>Reminder sent</Status></Row>
        <Row><span className="text-ink">Diya P. · ₹4,000</span><Status>Due 5 Jan</Status></Row>
      </div>
    ),
  },
  {
    tag: "Keep parents in the loop",
    title: "Parents see it. They stop calling.",
    description: "A parent login with attendance, test marks, fees and receipts. Absences and marks reach parents on WhatsApp the same day.",
    visual: (
      <div className="w-full max-w-sm rounded-lg border border-ink/10 bg-white p-5">
        <p className="text-sm text-ink/60">Parent login</p>
        <p className="font-heading font-bold text-ink">Aarav Mehta · Class 10</p>
        <div className="mt-4 grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10 text-center">
          {[
            ["94%", "Attendance"],
            ["86", "Last test"],
            ["Paid", "Fees"],
          ].map(([v, l]) => (
            <div key={l} className="py-3">
              <p className="font-heading text-xl font-bold text-ink tabular-nums">{v}</p>
              <p className="text-xs text-ink/60">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 h-16 flex items-end gap-1.5" aria-hidden>
          {[60, 72, 65, 80, 78, 86].map((h, i) => (
            <div key={i} style={{ height: `${h}%` }} className={cn("flex-1 rounded-sm", i === 5 ? "bg-marker" : "bg-ink/15")} />
          ))}
        </div>
      </div>
    ),
  },
];

// Desktop track = 8vw pad + 4 × 60vw panels + 3 × 4vw gaps + 8vw pad = 268vw → shift 168vw.
const TRACK_SHIFT = "-168vw";

export const HowItWorks = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], ["0vw", TRACK_SHIFT]);

  return (
    <section id="how" ref={ref} className={cn("relative bg-white", !reduced && "md:h-[400vh]")}>
      <div
        className={cn(
          "py-24 md:py-28",
          !reduced && "md:sticky md:top-0 md:h-screen md:py-0 md:flex md:flex-col md:justify-center md:overflow-hidden"
        )}
      >
        <div className="px-5 sm:px-8 md:px-[8vw] mb-10 md:mb-12 flex items-end justify-between gap-6">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
            One system. Four headaches gone.
          </h2>
          {!reduced && (
            <div className="hidden md:block h-0.5 w-40 shrink-0 bg-ink/10 mb-4">
              <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-ink" />
            </div>
          )}
        </div>

        <motion.div
          style={{ "--hx": x } as MotionStyle}
          className={cn(
            "flex flex-col gap-5 px-5 sm:px-8 md:flex-row md:w-max md:gap-[4vw] md:px-[8vw]",
            !reduced && "md:translate-x-(--hx)"
          )}
        >
          {PANELS.map((panel) => (
            <article
              key={panel.tag}
              className="relative md:w-[60vw] md:h-[56vh] shrink-0 grid md:grid-cols-2 gap-8 rounded-2xl border border-ink/10 bg-surface p-7 sm:p-10 md:p-12"
            >
              <div className="flex flex-col justify-between gap-6">
                <p className="font-heading font-semibold text-ink"><span className="marked">{panel.tag}</span></p>
                <div>
                  <h3 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.05] text-ink mb-4">
                    {panel.title}
                  </h3>
                  <p className="text-ink/70 text-lg leading-relaxed max-w-md">{panel.description}</p>
                </div>
              </div>

              <div className="hidden md:flex items-center justify-center">{panel.visual}</div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
