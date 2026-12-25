"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

interface AdminAuthShellProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
}

export function AdminAuthShell({ eyebrow, title, description, children }: AdminAuthShellProps) {
  return (
    <div className="grid min-h-screen bg-[#f2f1ee] text-[#101014] lg:grid-cols-[1.05fr_0.95fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-[#101014] p-10 text-[#f2f1ee] lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(600px 400px at 80% 15%, rgba(45,129,255,0.24) 0%, transparent 65%), radial-gradient(500px 380px at 10% 90%, rgba(45,129,255,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(242,241,238,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(242,241,238,0.35) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div
            className="orbit-ring orbit-ring-dashed"
            style={{
              width: "min(52vw, 620px)",
              height: "min(52vw, 620px)",
              left: "72%",
              top: "68%",
              borderColor: "rgba(242,241,238,0.16)",
            }}
          >
            <div className="orbit-rotor" style={{ "--orbit-duration": "40s" } as CSSProperties}>
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2d81ff] shadow-[0_0_18px_rgba(45,129,255,0.9)]" />
            </div>
          </div>
          <div
            className="orbit-ring"
            style={{
              width: "min(38vw, 440px)",
              height: "min(38vw, 440px)",
              left: "72%",
              top: "68%",
              borderColor: "rgba(242,241,238,0.12)",
            }}
          >
            <div className="orbit-rotor orbit-rotor-reverse" style={{ "--orbit-duration": "28s" } as CSSProperties}>
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2f1ee]/70" />
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center bg-[#2d81ff] font-mono text-sm font-bold text-[#f2f1ee]">
              Py
            </span>
            <span className="display-title text-lg leading-none">
              Python Training <span className="text-[#f2f1ee]/50">Ranchi</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg">
          <p className="hud-label text-[#f2f1ee]/40">Admin control room</p>
          <h2 className="display-title mt-4 text-5xl leading-[0.98] xl:text-6xl">
            Run the craft <span className="text-[#2d81ff]">behind the scenes.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#f2f1ee]/55">
            Manage courses, publish articles and stay on top of student enquiries from one clean,
            focused dashboard.
          </p>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-px border border-[#f2f1ee]/15 bg-[#f2f1ee]/15">
            {[
              { value: "06", label: "Courses" },
              { value: "06", label: "Articles" },
              { value: "98%", label: "Placement" },
            ].map((item) => (
              <div key={item.label} className="bg-[#101014] px-4 py-5">
                <div className="display-title text-3xl">{item.value}</div>
                <div className="hud-label mt-1.5 text-[#f2f1ee]/40">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between gap-4">
          <p className="hud-label text-[#f2f1ee]/35">
            © {new Date().getFullYear()} Python Training Ranchi
          </p>
          <Link
            href="/"
            className="hud-label inline-flex items-center gap-1.5 text-[#f2f1ee]/50 transition-colors hover:text-[#f2f1ee]"
          >
            Back to website
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </Link>
        </div>
      </aside>

      {/* Form panel */}
      <main className="relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(16,16,20,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(16,16,20,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          }}
        />

        <div className="relative z-10 w-full max-w-md">
          <div className="mb-8 flex items-center justify-between gap-4 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center bg-[#2d81ff] font-mono text-xs font-bold text-[#f2f1ee]">
                Py
              </span>
              <span className="display-title text-base leading-none">Python Training Ranchi</span>
            </Link>
            <Link href="/" className="hud-label text-[#101014]/40 hover:text-[#101014]">
              Website
            </Link>
          </div>

          <div className="border border-[#101014]/15 bg-[#faf9f7] p-6 shadow-[0_24px_60px_rgba(16,16,20,0.10)] sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 pb-4">
              <p className="hud-label text-[#101014]/45">{eyebrow}</p>
              <span className="hud-label flex items-center gap-1.5 text-[#101014]/35">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
                Secure
              </span>
            </div>

            <h1 className="display-title mt-6 text-3xl leading-[1.02] text-black sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#101014]/55">{description}</p>

            <div className="mt-7">{children}</div>
          </div>

          <p className="hud-label mt-5 text-center text-[#101014]/35">
            Protected admin area · Python Training Ranchi
          </p>
        </div>
      </main>
    </div>
  );
}
