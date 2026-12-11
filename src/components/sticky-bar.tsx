"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { button, cn } from "@/lib/utils";

const LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#demo", label: "See it work" },
  { href: "#how", label: "How it works" },
  { href: "#work", label: "Our work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export const StickyBar = () => {
  const { scrollY, scrollYProgress } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Hide while scrolling down, reveal on any scroll up.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 10);
    setHidden(latest > prev && latest > 200);
  });

  return (
    <motion.nav
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 w-full z-[100] border-b transition-[background-color,border-color,padding] duration-300",
        isScrolled ? "bg-white border-ink/10 py-3" : "bg-white border-transparent py-4 md:py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex justify-between items-center gap-6">
        <Link href="/" className="text-2xl md:text-3xl font-normal font-logo text-ink hover:opacity-80 transition-opacity">
          Webthism
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-[15px] font-medium text-ink/70 hover:text-ink transition-colors">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#enquiry"
          className={cn(button, "rounded-lg px-5 md:px-6 h-10 md:h-11 bg-ink text-white font-heading font-bold hover:bg-ink-soft transition-colors text-sm")}
        >
          Send an enquiry
        </a>
      </div>

      {/* Scroll progress */}
      <motion.div style={{ scaleX: scrollYProgress }} className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-marker" />
    </motion.nav>
  );
};
