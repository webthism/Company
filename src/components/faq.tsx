"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FAQS = [
  {
    question: "Is anything charged separately?",
    answer:
      "WhatsApp message charges are billed by Meta straight to your institute's own WhatsApp account, so you pay Meta directly, not us. Replies to parents who message you first are mostly free, and a fee reminder costs a few paise. For most institutes this comes to a few hundred rupees a month or less. Payment gateway fees for online fee payment are also paid by you. For Starter Site without the Care Plan, domain and hosting renewal from the second year is ₹2,999 a year.",
  },
  {
    question: "Do I have to sign a long contract?",
    answer:
      "No. Monthly plans have a 3-month minimum after launch. After that you can stop anytime with 30 days' notice. Pay for 12 months in advance and get 2 months free.",
  },
  {
    question: "Who owns the website and domain?",
    answer:
      "You do. The domain is registered in your institute's name, and all your content, photos and student data belong to you.",
  },
  {
    question: "Do I need a new WhatsApp number?",
    answer:
      "No. In most cases you can keep your current WhatsApp Business number, or use a new one if you prefer. We set up an official WhatsApp Business account in your institute's name.",
  },
  {
    question: "What happens if I stop paying the monthly fee?",
    answer:
      "We give you 7 days after the due date. After that, the WhatsApp assistant, fee reminders and parent login are paused, because they run on our servers. Your website stays online for 30 more days. If you leave, we hand over your domain and your website files, so you never lose what you paid for.",
  },
  {
    question: "Do I need to verify my business with Meta?",
    answer:
      "You can start without it. Verification lets you send reminders and notices to more than 250 parents a day. You need one business document, such as GST or another government business registration, and one address proof, such as a utility bill or bank statement. We guide you through every step.",
  },
  {
    question: "Is GST extra?",
    answer: "No. No GST is added to our prices.",
  },
  {
    question: "Can I start small and upgrade later?",
    answer:
      "Yes. Start with Starter Site and move to Admission Booster or Smart Institute anytime. You only pay the difference in the setup price.",
  },
  {
    question: "Will the system handle all my students?",
    answer:
      "Yes. Your website and parent login run on Cloudflare's global network, so they stay fast even on result day when every parent logs in at once. Smart Institute covers up to 500 students per branch, and you can add more anytime.",
  },
];

const VISIBLE = 4;

export const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="faq" className="relative w-full bg-surface py-24 md:py-32 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.6fr] gap-12 md:gap-16">
        <h2 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
          Questions owners ask before signing up.
        </h2>

        <div className="flex flex-col border-t border-ink/15">
          {FAQS.slice(0, showAll ? FAQS.length : VISIBLE).map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="border-b border-ink/15">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group w-full flex items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-heading text-lg md:text-xl font-bold text-ink">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="shrink-0 text-2xl leading-none text-ink/60 group-hover:text-ink"
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-12 max-w-[65ch] text-ink/75 text-base leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          {!showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="mt-6 self-start font-medium text-ink underline underline-offset-4"
            >
              Show all {FAQS.length} questions
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
