"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/ui/reveal";

const CHAT = [
  { from: "parent", text: "Hi, is admission open for the Class 10 board batch? What are the fees?", time: "11:47 PM" },
  { from: "bot", text: "Hello! Yes, admissions are open for Class 10 (CBSE). Fees are ₹3,500 a month. Batches run 4–6 PM or 6–8 PM, Mon–Sat.", time: "11:47 PM" },
  { from: "bot", text: "Would you like a free demo class? Please share the student's name.", time: "11:47 PM" },
  { from: "parent", text: "Aarav Mehta. Evening batch please.", time: "11:48 PM" },
  { from: "bot", text: "Done ✅ Demo class booked for Aarav, Tuesday 6 PM. Our counsellor will call you tomorrow at 10 AM.", time: "11:48 PM" },
] as const;

const POINTS = [
  "Answers questions on fees, timings, batches and location",
  "Collects the student's name, class and phone number",
  "Alerts you about every new lead and saves it to a Google Sheet",
  "Runs on your institute's own official WhatsApp Business number",
];

// Cards that float around the phone at different depths.
const FLOATERS = [
  {
    title: "New lead",
    body: "Aarav Mehta · Class 10 · Evening batch",
    note: "Saved to Google Sheet",
    className: "-left-6 lg:-left-24 top-16",
    z: 90,
    delay: 4.2,
  },
  {
    title: "Fee reminder sent",
    body: "Riya's fee of ₹3,500 is due on 5 Jan.",
    note: "3 days before due date",
    className: "-right-4 lg:-right-20 top-1/2",
    z: 60,
    delay: 4.8,
  },
  {
    title: "Absence alert",
    body: "Kabir was absent today. Parent informed.",
    note: "Sent same day",
    className: "-left-2 lg:-left-16 bottom-10",
    z: 120,
    delay: 5.4,
  },
];

const Tick = () => (
  <svg className="inline h-3 w-4 text-[#53bdeb]" viewBox="0 0 16 11" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
    <path d="M1 6l3 3 6-7M6 9l1 1 6-8" />
  </svg>
);

function Phone() {
  return (
    <div className="relative w-[290px] sm:w-[320px] rounded-[2.8rem] bg-[#0b0f1a] p-3 shadow-[0_40px_80px_rgba(11,22,51,0.25)]">
      <div className="overflow-hidden rounded-[2.2rem] bg-[#0b141a]">
        {/* Chat header */}
        <div className="flex items-center gap-3 bg-[#1f2c34] px-4 pt-7 pb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-marker font-heading text-sm font-bold text-ink">YI</div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">Your Institute</p>
            <p className="text-[11px] text-white/50">Official business account</p>
          </div>
        </div>
        {/* Messages */}
        <div className="flex h-[470px] flex-col gap-2 px-3 py-4 [background-image:radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:14px_14px]">
          <p className="mx-auto mb-1 rounded-md bg-[#1f2c34] px-2 py-0.5 text-[10px] text-white/60">TODAY</p>
          {CHAT.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.4 + i * 0.8, ease: EASE }}
              className={cn(
                "max-w-[82%] rounded-lg px-2.5 py-1.5 text-[12.5px] leading-snug text-white/90",
                m.from === "parent" ? "self-start rounded-tl-none bg-[#202c33]" : "self-end rounded-tr-none bg-[#005c4b]"
              )}
            >
              {m.text}
              <span className="ml-2 inline-flex items-center gap-1 align-bottom text-[9.5px] text-white/45">
                {m.time}
                {m.from === "bot" && <Tick />}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const WhatsAppDemo = () => {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [0, 0, 0] : [-28, -12, 6]);
  const rotateX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [10, -4]);

  return (
    <section id="demo" ref={ref} className="relative w-full bg-surface py-24 md:py-36 px-5 sm:px-8 overflow-hidden">
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-10 items-center">
        <div>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
            It&apos;s 11:47 PM. Your institute just replied.
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink/70 leading-relaxed">
            Your WhatsApp admission assistant works while you sleep. Parents get answers in seconds, and you wake up to
            leads that are ready to call.
          </p>
          <ul className="mt-8 flex flex-col border-t border-ink/10">
            {POINTS.map((p) => (
              <li key={p} className="border-b border-ink/10 py-4 text-ink">
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink/60">Demo conversation. Your assistant uses your real fees, batches and timings.</p>
        </div>

        <div className="relative flex justify-center [perspective:1400px]">
          <motion.div style={{ rotateY, rotateX }} className="preserve-3d relative">
            <Phone />
            {FLOATERS.map((f) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: reduced ? 0 : f.delay, ease: EASE }}
                style={{ translateZ: f.z }}
                className={cn(
                  "absolute hidden sm:block w-56 rounded-xl border border-ink/10 bg-white p-4 shadow-[0_20px_40px_rgba(11,22,51,0.12)]",
                  f.className
                )}
              >
                <p className="flex items-center gap-2 font-heading text-sm font-bold text-ink">
                  <span className="h-2 w-2 rounded-full bg-marker" />
                  {f.title}
                </p>
                <p className="mt-1.5 text-sm text-ink/75 leading-snug">{f.body}</p>
                <p className="mt-2 text-xs text-ink/60">{f.note}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
