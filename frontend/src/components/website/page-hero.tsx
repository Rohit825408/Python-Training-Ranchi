import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";

interface PageHeroProps {
  index: string;
  label: string;
  meta: string;
  title: ReactNode;
  description: string;
  aside?: ReactNode;
  children?: ReactNode;
}

export function PageHero({
  index,
  label,
  meta,
  title,
  description,
  aside,
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#f2f1ee] text-[#101014]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 420px at 78% 20%, #faf9f7 0%, rgba(250,249,247,0) 65%), radial-gradient(700px 360px at 15% 85%, rgba(45,129,255,0.07) 0%, rgba(45,129,255,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(16,16,20,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(16,16,20,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 70% 30%, black 10%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, black 10%, transparent 70%)",
        }}
      />

      {/* Subtle orbital decoration behind the hero panel */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden opacity-70 md:block">
        <div
          className="orbit-ring orbit-ring-dashed"
          style={{ width: "clamp(420px, 48vw, 720px)", height: "clamp(420px, 48vw, 720px)", left: "82%", top: "52%" }}
        >
          <div className="orbit-rotor" style={{ "--orbit-duration": "44s" } as CSSProperties}>
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2d81ff] shadow-[0_0_14px_rgba(45,129,255,0.75)]" />
          </div>
        </div>
        <div
          className="orbit-ring"
          style={{ width: "clamp(300px, 34vw, 520px)", height: "clamp(300px, 34vw, 520px)", left: "82%", top: "52%" }}
        >
          <div className="orbit-rotor orbit-rotor-reverse" style={{ "--orbit-duration": "32s" } as CSSProperties}>
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#101014]/40" />
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1280px] border-x border-[#101014]/15">
        <span aria-hidden="true" className="tick tick-half -left-[6px] -top-[5px] z-[2]" />
        <span aria-hidden="true" className="tick tick-half -right-[5px] -top-[5px] z-[2]" />

        <div className="border-b border-[#101014]/15">
          <div className="flex items-center justify-between gap-4 px-6 py-3 md:px-10">
            <p className="hud-label text-[#101014]/60">
              <span className="text-[#101014]/40">{index}</span>
              <span aria-hidden="true" className="mx-2 text-[#101014]/40">/</span>
              {label}
            </p>
            <p className="hud-label hidden text-[#101014]/40 sm:block">{meta}</p>
          </div>
        </div>

        <div className="grid gap-10 px-6 pb-14 pt-12 md:px-10 md:pb-20 md:pt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end">
          <div className="relative z-10 min-w-0">
            <h1 className="display-title max-w-4xl text-4xl leading-[0.98] text-black sm:text-5xl md:text-6xl xl:text-7xl">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#101014]/60 sm:text-lg">
              {description}
            </p>
            {children}
          </div>
          {aside ? <div className="relative z-10">{aside}</div> : null}
        </div>

        <div className="flex flex-col gap-2 border-t border-[#101014]/15 px-6 py-4 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p className="hud-label text-[#101014]/40">
            <Link href="/" className="transition-colors hover:text-[#101014]">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span className="text-[#101014]/60">{label}</span>
          </p>
          <p className="hud-label flex items-center gap-2 text-[#101014]/40">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
            Python Training Ranchi · Ranchi, Jharkhand
          </p>
        </div>
      </div>
    </section>
  );
}
