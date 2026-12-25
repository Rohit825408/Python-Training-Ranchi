"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/website/page-hero";

const contactDetails = [
  { label: "Location", value: "Ranchi, Jharkhand, India" },
  { label: "Email", value: "hello@pythontrainingranchi.com", href: "mailto:hello@pythontrainingranchi.com" },
  { label: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { label: "Hours", value: "Mon – Sat · 9:00 AM – 7:00 PM" },
];

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));
    setSubmitting(false);
    setStatus("success");

    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <main className="min-h-screen bg-[#f2f1ee] text-[#101014]">
      <PageHero
        index="04"
        label="Contact"
        meta="Admissions · Mentorship · Support"
        title={
          <>
            Let&apos;s build
            <br />
            <span className="text-[#2d81ff]">something.</span>
          </>
        }
        description="Get in touch with Python Training Ranchi for inquiries about our courses, batch timings, fees or career guidance. Our team replies within 24 hours."
        aside={
          <div className="border border-[#101014]/15 bg-[#faf9f7] shadow-[0_18px_50px_rgba(16,16,20,0.08)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-5 py-3">
              <p className="hud-label text-[#101014]/60">Contact details</p>
              <span className="hud-label flex items-center gap-1.5 text-[#101014]/35">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
                Open
              </span>
            </div>
            <div className="divide-y divide-[#101014]/15">
              {contactDetails.map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <span className="hud-label shrink-0 pt-0.5 text-[#101014]/40">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className="text-right text-sm font-medium text-[#101014] underline decoration-[#101014]/20 underline-offset-4 transition-colors hover:decoration-[#101014]">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-right text-sm font-medium text-[#101014]">{item.value}</span>
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#101014]/15 px-5 py-3">
              <p className="hud-label text-[#101014]/40">Avg. response</p>
              <p className="hud-label text-[#101014]/60">Within 24 hours</p>
            </div>
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact-form"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
          >
            Send a Message
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
          <Link
            href="/courses"
            className="inline-flex h-12 items-center justify-center border border-[#101014]/40 bg-[#f2f1ee] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors hover:border-transparent hover:bg-[#101014] hover:text-[#f2f1ee]"
          >
            View Courses
          </Link>
        </div>
      </PageHero>

      <div id="contact-form" className="mx-auto max-w-[1280px] border-x border-[#101014]/15">
        <div className="border-b border-[#101014]/15">
          <div className="flex items-center justify-between gap-4 px-6 py-3 md:px-10">
            <p className="hud-label text-[#101014]/60">
              <span className="text-[#101014]/40">01</span>
              <span aria-hidden="true" className="mx-2 text-[#101014]/40">/</span>
              Get in touch
            </p>
            <p className="hud-label hidden text-[#101014]/40 sm:block">
              Admissions &amp; course enquiries
            </p>
          </div>
        </div>

        <div className="grid gap-px bg-[#101014]/15 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-[#f2f1ee] p-6 md:p-10">
            <p className="hud-label text-[#101014]/40">Talk to a real person</p>
            <h2 className="display-title mt-4 text-3xl leading-tight text-black md:text-4xl">
              Questions about a course? <span className="text-[#2d81ff]">We can help.</span>
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#101014]/60">
              Not sure which Python track fits your level? Share your background and goals — we
              will recommend a learning path and upcoming batch.
            </p>

            <div className="mt-8 divide-y divide-[#101014]/15 border-y border-[#101014]/15">
              {contactDetails.map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-4 py-3.5">
                  <span className="hud-label shrink-0 pt-0.5 text-[#101014]/40">{item.label}</span>
                  {item.href ? (
                    <a href={item.href} className="text-right text-sm font-medium text-[#101014] underline decoration-[#101014]/20 underline-offset-4 transition-colors hover:decoration-[#101014]">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-right text-sm font-medium text-[#101014]">{item.value}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 border border-[#101014]/15 bg-[#faf9f7] p-5">
              <p className="hud-label text-[#101014]/40">What happens next</p>
              <ol className="mt-4 space-y-3">
                {[
                  "We review your message and goals.",
                  "A mentor calls you back within 24 hours.",
                  "You get a free batch & roadmap consultation.",
                ].map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#101014]/65">
                    <span className="hud-label mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#101014] text-[10px] text-[#f2f1ee]">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="bg-[#f2f1ee] p-6 md:p-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2 className="display-title text-3xl text-black md:text-4xl">Send a message</h2>
              <span className="hud-label border border-[#101014]/15 bg-[#e9e8e4] px-2 py-1 text-[#101014]/50">
                Step 01 / 01
              </span>
            </div>

            {status === "success" && (
              <div className="mb-6 border border-[#101014]/15 bg-[#faf9f7] p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#2d81ff] text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 12 5 5L20 7" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-semibold text-[#101014]">
                      Thank you! Your message has been sent successfully.
                    </p>
                    <p className="mt-1 text-sm text-[#101014]/55">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="border border-[#101014]/15 bg-[#faf9f7] p-5 shadow-[0_14px_34px_rgba(16,16,20,0.06)] sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="hud-label text-[#101014]/50">Full name *</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    disabled={submitting}
                    className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
                  />
                </label>
                <label className="block">
                  <span className="hud-label text-[#101014]/50">Email *</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    disabled={submitting}
                    className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="hud-label text-[#101014]/50">Phone (optional)</span>
                  <input
                    type="text"
                    name="phone"
                    placeholder="+91 98765 43210"
                    disabled={submitting}
                    className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="hud-label text-[#101014]/50">Subject (optional)</span>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Course enquiry, batch timing..."
                    disabled={submitting}
                    className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="hud-label text-[#101014]/50">Message *</span>
                  <textarea
                    name="message"
                    placeholder="Tell us about your goals..."
                    rows={5}
                    required
                    disabled={submitting}
                    className="mt-2 w-full resize-y border border-[#101014]/20 bg-[#f2f1ee] px-3 py-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting ? "Sending..." : "Send Message"}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
              <p className="mt-3 text-xs text-[#101014]/40">
                By submitting, you agree to be contacted about courses and batches.
              </p>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
