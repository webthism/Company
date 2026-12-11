"use client";

import { useState } from "react";
import { button, cn } from "@/lib/utils";

const WHATSAPP = "919811852293";

const STUDENTS = ["Under 100", "100 to 300", "300 to 500", "More than 500"];
const PLANS = ["Not sure yet", "Starter Site", "Admission Booster", "Smart Institute"];

const input =
  "w-full h-12 rounded-lg border border-ink/25 bg-white px-4 text-ink placeholder:text-ink/50 focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/20";

function Field({ label, optional, children }: { label: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-ink/60"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

export const Enquiry = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setValues(data);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(res.status === 400 && body.error ? body.error : "");
      }
      setStatus("sent");
    } catch (err) {
      setError((err as Error).message);
      setStatus("error");
    }
  };

  // If sending fails, the same details go to WhatsApp so the lead isn't lost.
  const whatsappText = encodeURIComponent(
    `Hi Webthism, I'd like to know more.\nName: ${values.name ?? ""}\nInstitute: ${values.institute ?? ""}\nCity: ${values.city ?? ""}`
  );

  return (
    <section id="enquiry" className="relative w-full bg-white py-24 md:py-32 px-5 sm:px-8 border-t border-ink/10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20">
        <div>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.02] text-ink">
            Tell us about your institute.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-ink/70 leading-relaxed">
            Fill this in and we&apos;ll message you on WhatsApp with what we&apos;d set up for your institute and the exact
            price.
          </p>
          <div className="mt-10 border-t border-ink/10 pt-6">
            <p className="text-ink/70">Rather talk now?</p>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-heading text-xl font-bold text-ink underline decoration-marker decoration-[5px] underline-offset-[5px] hover:decoration-ink"
            >
              WhatsApp us at +91 98118 52293
            </a>
          </div>
        </div>

        {status === "sent" ? (
          <div className="rounded-2xl bg-surface p-8 sm:p-12 self-start" role="status">
            <h3 className="font-heading text-3xl font-extrabold tracking-[-0.02em] text-ink">Thanks, {values.name}.</h3>
            <p className="mt-4 text-lg text-ink/75 leading-relaxed">
              We&apos;ve got your enquiry and will message you on WhatsApp at {values.phone}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-x-5 gap-y-6">
            <Field label="Your name">
              <input name="name" required maxLength={80} autoComplete="name" className={input} />
            </Field>
            <Field label="Institute name">
              <input name="institute" required maxLength={120} autoComplete="organization" className={input} />
            </Field>
            <Field label="WhatsApp number">
              <input
                name="phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                pattern="[0-9+ \-]{10,16}"
                title="10-digit mobile number"
                placeholder="98765 43210"
                className={input}
              />
            </Field>
            <Field label="City">
              <input name="city" required maxLength={60} autoComplete="address-level2" className={input} />
            </Field>
            <Field label="How many students?" optional>
              <select name="students" defaultValue="" className={input}>
                <option value="">Choose one</option>
                {STUDENTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Interested in" optional>
              <select name="plan" defaultValue="Not sure yet" className={input}>
                {PLANS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </Field>
            <div className="sm:col-span-2">
              <Field label="Anything else we should know?" optional>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1500}
                  className={cn(input, "h-auto py-3 resize-y")}
                  placeholder="Courses you run, what's bothering you most, when admissions start…"
                />
              </Field>
            </div>
            {/* Honeypot for bots: hidden from people and screen readers */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className={cn(button, "h-14 px-10 rounded-lg font-heading font-bold text-base bg-ink text-white hover:bg-ink-soft transition-colors")}
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </button>
              <p className="text-sm text-ink/60">We only use these details to reply to you.</p>
            </div>

            {status === "error" && (
              <p className="sm:col-span-2 rounded-lg bg-red-50 px-4 py-3 text-red-800" role="alert">
                {error || "Sorry, that didn't go through."}{" "}
                {!error && (
                  <a
                    href={`https://wa.me/${WHATSAPP}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                  >
                    Send it on WhatsApp instead.
                  </a>
                )}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
