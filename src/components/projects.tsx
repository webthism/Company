"use client";

import { Reveal } from "@/components/ui/reveal";

const PROJECTS = [
  { name: "My Health My Lab", type: "Diagnostics booking", url: "https://myhealthmylab.in/" },
  { name: "Mohit Gas Service", type: "Gas pipeline services · Sonipat", url: "https://www.mohitgasservice.com/" },
  { name: "Solid Roots Realty", type: "Real estate marketplace", url: "https://solidroots.in/" },
  { name: "CampusDex", type: "Student community platform", url: "https://campusdex.com/" },
  { name: "AB Narrow Fabrics", type: "Narrow fabric manufacturer · Delhi", url: "https://abnarrowfabrics.com/" },
  { name: "DP Tour & Travels", type: "Car leasing", url: "https://dptourandtravels.com/" },
];

export const Projects = () => (
  <section id="work" className="relative w-full bg-white py-24 md:py-32 px-5 sm:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="mb-12 md:mb-16 max-w-2xl">
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
          Sites we&apos;ve built.
        </h2>
        <p className="mt-5 text-ink/70 text-lg">Live websites for real businesses. Click through and see for yourself.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.url} delay={i * 0.08}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between gap-8 rounded-2xl border border-ink/10 bg-surface p-7 transition-colors hover:border-ink/30"
            >
              <div>
                <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] text-ink">{p.name}</h3>
                <p className="mt-2 text-ink/70">{p.type}</p>
              </div>
              <span className="text-sm font-semibold text-ink/60 group-hover:text-ink transition-colors">
                {new URL(p.url).hostname.replace(/^www\./, "")} ↗
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
