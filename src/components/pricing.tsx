"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { button, cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const VISIBLE_FEATURES = 4;

const TIERS = [
  {
    name: "Starter Site",
    setup: "₹19,999",
    setupNote: "one-time",
    monthly: "Optional Care Plan · ₹1,499/mo",
    tagline: "A clean, fast website that gets your institute found on Google and brings enquiries to your WhatsApp.",
    delivery: "Live in 7 working days",
    features: [
      "Up to 5 pages: Home, About & Faculty, Courses, Results, Contact",
      "Enquiry form that sends every lead to your WhatsApp and email",
      "WhatsApp chat and tap-to-call buttons on every page",
      "Google Business Profile set up or improved, so you show up for “coaching near me”",
      "Mobile-friendly design that loads fast on any phone",
      "Google Maps location on the Contact page",
      "Basic local SEO for your city and courses",
      "Free domain (.in or .com) and hosting for the first year, with SSL",
      "2 rounds of changes before launch",
      "30 days of free support after launch",
    ],
    monthlyTitle: "Care Plan (optional)",
    monthlyItems: [
      "Hosting and domain renewals handled",
      "Up to 5 small updates a month (results, batch timings, notices)",
      "Backups and uptime checks",
    ],
    highlight: false,
  },
  {
    name: "Admission Booster",
    setup: "₹34,999",
    setupNote: "setup",
    monthly: "+ ₹3,999/mo",
    tagline: "Your website plus a WhatsApp assistant that answers parents day and night and chases fees for you.",
    delivery: "Live in 14 working days",
    features: [
      "Everything in Starter Site",
      "WhatsApp admission assistant on your official number, working 24x7",
      "Automatic fee reminders to parents on WhatsApp",
      "All leads saved in one Google Sheet you can open on your phone",
      "Up to 10 pages: a page per course, batches & timetable, toppers & results, notices",
      "Free demo class booking form",
      "Assistant answers fees, timings, batches and location, collects name, class and phone, and alerts you about every lead",
      "3 rounds of changes before launch",
    ],
    monthlyTitle: "Every month, we take care of",
    monthlyItems: [
      "Fee reminders: 3 days before the due date, on the due date, and when overdue",
      "Batch announcements and holiday notices sent to parents on WhatsApp",
      "Updating your assistant's answers when fees, batches or timings change",
      "Up to 10 website updates a month",
      "A monthly report of new enquiries and where they came from",
      "Hosting, domain renewal, backups and priority WhatsApp support",
    ],
    highlight: true,
  },
  {
    name: "Smart Institute",
    setup: "₹74,999",
    setupNote: "setup",
    monthly: "+ ₹4,999/mo",
    tagline: "A complete system for growing institutes. Parents see everything in one place, and your staff spend less time on registers and calls.",
    delivery: "Live in 30 working days",
    features: [
      "Everything in Admission Booster",
      "Parent login: attendance, test marks, fee status and receipts",
      "Teachers mark attendance from their phone in under a minute",
      "Same-day absence alerts and test marks to parents on WhatsApp",
      "Digital fee records and receipts",
      "For up to 500 students at one branch",
      "1-hour training session for you and your staff, at your institute",
      "4 rounds of changes before launch",
    ],
    monthlyTitle: "Every month, we take care of",
    monthlyItems: [
      "Everything in the Admission Booster monthly plan",
      "Hosting and upkeep of the parent login and student records",
      "Adding new students, batches and teachers whenever you need",
      "A monthly attendance and fee summary for each batch",
      "Same-day fixes for anything urgent",
    ],
    highlight: false,
  },
];

const COMPARE: [string, string, string, string][] = [
  ["Setup price", "₹19,999", "₹34,999", "₹74,999"],
  ["Monthly price", "₹1,499 (optional)", "₹3,999", "₹4,999"],
  ["Website pages", "Up to 5", "Up to 10", "Up to 10"],
  ["Enquiry form and WhatsApp button", "Yes", "Yes", "Yes"],
  ["Google Business Profile setup", "Yes", "Yes", "Yes"],
  ["WhatsApp admission assistant (24x7)", "No", "Yes", "Yes"],
  ["Leads saved in Google Sheet", "No", "Yes", "Yes"],
  ["Fee reminders on WhatsApp", "No", "Yes", "Yes"],
  ["Notices and holiday messages", "No", "Yes", "Yes"],
  ["Parent login (attendance, marks, fees)", "No", "No", "Yes"],
  ["Absence and marks alerts to parents", "No", "No", "Yes"],
  ["Website updates", "5/mo with Care Plan", "10 a month", "10 a month"],
  ["Rounds of changes", "2", "3", "4"],
  ["Ready in", "7 working days", "14 working days", "30 working days"],
];

const ADDONS = [
  ["Extra website page", "₹1,499 per page"],
  ["Hindi version of your website", "₹3,999 one-time"],
  ["Online fee payment by UPI and card, with the payment link in fee reminders", "₹4,999 one-time"],
  ["Google review request sent to parents on WhatsApp after results", "₹1,999 one-time"],
  ["Extra branch on Smart Institute", "₹9,999 setup + ₹1,499/mo"],
  ["Every extra 250 students on Smart Institute", "₹999 a month"],
];

const CheckIcon = ({ className }: { className: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const Feature = ({ text, featured }: { text: string; featured: boolean }) => (
  <li className="flex items-start gap-3">
    <CheckIcon className={cn("w-4 h-4 shrink-0 mt-1", featured ? "text-marker" : "text-ink")} />
    <span className={cn("leading-relaxed", featured ? "text-white/85" : "text-ink/80")}>{text}</span>
  </li>
);

function TierCard({ tier }: { tier: (typeof TIERS)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const extra = tier.features.slice(VISIBLE_FEATURES);
  const featured = tier.highlight;

  return (
    <div
      className={cn(
        "relative h-full flex flex-col overflow-hidden rounded-2xl px-8 pb-8 sm:px-9 sm:pb-9",
        featured ? "bg-ink text-white" : "bg-white text-ink border border-ink/15"
      )}
    >
      {/* Highlighter band on the recommended plan; an invisible twin keeps the other cards aligned. */}
      <p
        className={cn("-mx-8 sm:-mx-9 mb-7 px-8 sm:px-9 py-2.5 text-sm font-bold", featured ? "bg-marker text-ink" : "invisible")}
        aria-hidden={!featured}
      >
        Recommended for most institutes
      </p>
      <h3 className="font-heading text-2xl font-bold mb-3">{tier.name}</h3>
      <p className={cn("leading-relaxed mb-8", featured ? "text-white/75" : "text-ink/70")}>{tier.tagline}</p>
      <p className="font-heading text-5xl font-bold tracking-[-0.02em] tabular-nums [font-stretch:90%]">
        {tier.setup}
        <span className={cn("ml-2 text-base font-medium tracking-normal", featured ? "text-white/65" : "text-ink/60")}>{tier.setupNote}</span>
      </p>
      <p className={cn("mt-2 font-heading font-semibold", featured && "text-marker")}>{tier.monthly}</p>
      <p className={cn("mt-1 text-sm mb-8", featured ? "text-white/65" : "text-ink/60")}>{tier.delivery}</p>

      <ul className={cn("flex flex-col gap-3 border-t pt-6", featured ? "border-white/15" : "border-ink/10")}>
        {tier.features.slice(0, VISIBLE_FEATURES).map((f) => (
          <Feature key={f} text={f} featured={featured} />
        ))}
      </ul>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <ul className="flex flex-col gap-3 pt-3">
              {extra.map((f) => (
                <Feature key={f} text={f} featured={featured} />
              ))}
            </ul>
            <p className="mt-6 mb-3 font-heading font-semibold">{tier.monthlyTitle}</p>
            <ul className="flex flex-col gap-3">
              {tier.monthlyItems.map((f) => (
                <Feature key={f} text={f} featured={featured} />
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className={cn("mt-4 mb-8 self-start text-sm font-medium underline underline-offset-4", featured ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-ink")}
      >
        {expanded ? "Show less" : `See all ${tier.features.length + tier.monthlyItems.length} inclusions`}
      </button>

      <a
        href="#enquiry"
        className={cn(
          button,
          "mt-auto w-full h-12 px-8 rounded-lg font-heading font-bold text-base transition-colors",
          featured ? "bg-marker text-ink hover:bg-white" : "border border-ink/25 text-ink hover:border-ink"
        )}
      >
        Enquire about {tier.name}
      </a>
    </div>
  );
}

const Cell = ({ value }: { value: string }) =>
  value === "Yes" ? (
    <CheckIcon className="mx-auto h-5 w-5 text-ink" />
  ) : value === "No" ? (
    <span className="text-ink/30" aria-label="No">—</span>
  ) : (
    <span>{value}</span>
  );

export const Pricing = () => {
  const [showCompare, setShowCompare] = useState(false);

  return (
    <section id="pricing" className="relative w-full bg-white py-24 md:py-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 md:mb-16 grid lg:grid-cols-2 gap-6 items-end">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
            Three plans. Fixed prices.
          </h2>
          <p className="text-lg text-ink/70 max-w-lg lg:justify-self-end">
            No hidden charges and no GST added. The domain is registered in your institute&apos;s name, and your content
            stays yours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch max-w-xl lg:max-w-none mx-auto">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} y={20}>
              <TierCard tier={tier} />
            </Reveal>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-ink/70">
          {[
            "50% to start, 50% at launch",
            "Monthly fees start the month after launch",
            "3-month minimum, then cancel anytime",
            "Pay 12 months ahead, get 2 months free",
          ].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        {/* Compare table */}
        <div className="mt-14 border-t border-ink/10 pt-8">
          <button
            onClick={() => setShowCompare(!showCompare)}
            aria-expanded={showCompare}
            className="font-heading font-semibold text-ink underline decoration-marker decoration-[5px] underline-offset-[5px] hover:decoration-ink"
          >
            {showCompare ? "Hide the comparison" : "Compare all three plans"}
          </button>
        </div>
        <AnimatePresence initial={false}>
          {showCompare && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <div className="mt-8 overflow-x-auto" data-lenis-prevent>
                <table className="w-full min-w-[640px]">
                  <thead>
                    <tr className="border-b-2 border-ink text-left">
                      <th className="py-3 pr-5 font-heading font-semibold text-ink/70">Feature</th>
                      {TIERS.map((t) => (
                        <th key={t.name} className="px-5 py-3 text-center font-heading font-bold text-ink">
                          {t.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE.map(([label, ...vals]) => (
                      <tr key={label} className="border-b border-ink/10">
                        <td className="py-3.5 pr-5 text-ink/75">{label}</td>
                        {vals.map((v, i) => (
                          <td key={i} className={cn("px-5 py-3.5 text-center text-ink", i === 1 && "bg-surface")}>
                            <Cell value={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add-ons */}
        <div className="mt-16 grid md:grid-cols-[1fr_2fr] gap-6 md:gap-16">
          <div>
            <h3 className="font-heading text-2xl font-bold text-ink">Add-ons</h3>
            <p className="mt-2 text-ink/70">Add any of these to a plan.</p>
          </div>
          <ul className="border-t border-ink/10">
            {ADDONS.map(([name, price]) => (
              <li key={name} className="flex items-start justify-between gap-6 border-b border-ink/10 py-4">
                <span className="text-ink/80">{name}</span>
                <span className="shrink-0 font-heading font-semibold text-ink tabular-nums">{price}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
