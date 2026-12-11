"use client";

import { useEffect, useState } from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StickyBar } from "@/components/sticky-bar";
import { Hero } from "@/components/hero";
import { PainGrid, Problem } from "@/components/problem";
import { WhatsAppDemo } from "@/components/whatsapp-demo";
import { HowItWorks } from "@/components/how-it-works";
import { Projects } from "@/components/projects";
import { TestimonialSection } from "@/components/testimonials";
import { Pricing } from "@/components/pricing";
import { Faq } from "@/components/faq";
import { Enquiry } from "@/components/enquiry";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isLoading && window.innerWidth >= 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <main className="min-h-screen bg-white">
      <LoadingScreen onComplete={() => setIsLoading(false)} />
      <SmoothScroll />
      <StickyBar />

      <Hero ready={!isLoading} />
      <Problem />
      <PainGrid />
      <WhatsAppDemo />
      <HowItWorks />
      <Projects />
      <TestimonialSection />
      <Pricing />
      <Faq />
      <Enquiry />
      <SiteFooter />
    </main>
  );
}
