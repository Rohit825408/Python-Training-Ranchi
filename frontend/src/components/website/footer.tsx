"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const courseLinks = [
  { href: "/courses", label: "Python Basics" },
  { href: "/courses", label: "Python with Flask" },
  { href: "/courses", label: "Data Science" },
  { href: "/courses", label: "Automation & Scripting" },
  { href: "/courses", label: "Django Framework" },
  { href: "/courses", label: "Machine Learning" },
];

const resourceLinks = [
  { href: "/courses", label: "Course Catalog" },
  { href: "/blog", label: "Tutorials & Blog" },
  { href: "/about", label: "About the Institute" },
  { href: "/contact", label: "Support & FAQ" },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-center gap-1.5 text-sm text-[#101014]/60 transition-colors hover:text-[#101014]"
      >
        <span className="h-px w-0 bg-[#2d81ff] transition-all duration-200 group-hover:w-3" />
        {label}
      </Link>
    </li>
  );
}

export function Footer() {
  const pathname = usePathname();

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/protected") ||
    pathname === "/website"
  ) {
    return null;
  }

  return (
    <footer className="relative border-t border-[#101014]/15 bg-[#f2f1ee] text-[#101014]">
      <div className="relative mx-auto max-w-[1280px] border-x border-[#101014]/15">
        <span aria-hidden="true" className="tick tick-half -left-[6px] -top-[5px] z-[1]" />
        <span aria-hidden="true" className="tick tick-half -right-[5px] -top-[5px] z-[1]" />

        {/* CTA band */}
        <div className="border-b border-[#101014]/15 px-6 py-14 md:px-10 md:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="hud-label mb-4 text-[#101014]/45">Start your Python journey</p>
              <h2 className="display-title text-4xl leading-[1.02] text-black sm:text-5xl md:text-6xl">
                Build your future <span className="text-[#2d81ff]">with Python.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#101014]/60">
                Hands-on training, real projects and mentor support in Ranchi. Go from your first
                line of code to a job-ready developer portfolio.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
              <Link
                href="/contact"
                className="inline-flex h-12 w-fit items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
              >
                Enquire Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/courses"
                className="inline-flex h-12 w-fit items-center justify-center gap-2 border border-[#101014]/40 bg-[#f2f1ee] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors hover:border-transparent hover:bg-[#101014] hover:text-[#f2f1ee]"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid gap-px bg-[#101014]/15 lg:grid-cols-12">
          <div className="bg-[#f2f1ee] px-6 py-10 md:px-10 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 text-[#101014]">
              <span className="flex h-9 w-9 items-center justify-center bg-[#2d81ff] font-mono text-sm font-bold text-[#f2f1ee]">
                Py
              </span>
              <span className="display-title text-lg leading-none">
                Python Training <span className="text-[#101014]/50">Ranchi</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#101014]/55">
              Practical Python training built for Ranchi&apos;s next generation of developers.
              Learn by building, ship real projects and grow with mentor-led guidance.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {[
                {
                  label: "GitHub",
                  href: "https://github.com",
                  path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
                },
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452z",
                },
                {
                  label: "X",
                  href: "https://x.com",
                  path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z",
                },
                {
                  label: "YouTube",
                  href: "https://youtube.com",
                  path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center border border-[#101014]/15 bg-[#faf9f7] text-[#101014]/60 transition-colors hover:border-[#101014] hover:bg-[#101014] hover:text-[#f2f1ee]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-[#f2f1ee] px-6 py-10 md:px-8 lg:col-span-2">
            <p className="hud-label text-[#101014]/40">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <FooterLink key={link.label} {...link} />
              ))}
            </ul>
          </div>

          <div className="bg-[#f2f1ee] px-6 py-10 md:px-8 lg:col-span-3">
            <p className="hud-label text-[#101014]/40">Courses</p>
            <ul className="mt-4 space-y-2.5">
              {courseLinks.map((link) => (
                <FooterLink key={link.label} {...link} />
              ))}
            </ul>
          </div>

          <div className="bg-[#f2f1ee] px-6 py-10 md:px-8 lg:col-span-3">
            <p className="hud-label text-[#101014]/40">Resources</p>
            <ul className="mt-4 space-y-2.5">
              {resourceLinks.map((link) => (
                <FooterLink key={link.label} {...link} />
              ))}
            </ul>

            <p className="hud-label mt-8 text-[#101014]/40">Contact</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#101014]/60">
              <li>Ranchi, Jharkhand, India</li>
              <li>
                <a href="mailto:hello@pythontrainingranchi.com" className="transition-colors hover:text-[#101014]">
                  hello@pythontrainingranchi.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="transition-colors hover:text-[#101014]">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-[#101014]/15 px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p className="hud-label text-[#101014]/40">
            © {new Date().getFullYear()} Python Training Ranchi. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/about" className="hud-label text-[#101014]/40 transition-colors hover:text-[#101014]">
              Privacy
            </Link>
            <Link href="/about" className="hud-label text-[#101014]/40 transition-colors hover:text-[#101014]">
              Terms
            </Link>
            <Link href="/contact" className="hud-label text-[#101014]/40 transition-colors hover:text-[#101014]">
              Support
            </Link>
            <span className="hud-label flex items-center gap-1.5 text-[#101014]/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
              Made in Ranchi
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
