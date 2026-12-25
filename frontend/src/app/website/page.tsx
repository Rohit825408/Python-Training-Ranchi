"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { CSSProperties } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface OrbitRing {
  size: string;
  duration: string;
  reverse?: boolean;
  dashed?: boolean;
  icons: string[];
  accent?: boolean;
}

const ORBIT_RINGS: OrbitRing[] = [
  {
    size: "clamp(300px, 46vw, 560px)",
    duration: "26s",
    icons: ["code", "terminal"],
  },
  {
    size: "clamp(440px, 66vw, 820px)",
    duration: "38s",
    reverse: true,
    dashed: true,
    icons: ["python", "database", "rocket"],
  },
  {
    size: "clamp(580px, 86vw, 1080px)",
    duration: "52s",
    icons: ["spark", "code", "chart", "python"],
    accent: true,
  },
];

function OrbitIcon({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "python") {
    return (
      <svg {...common}>
        <path d="M12 3c-2.8 0-4.5 1.2-4.5 3.2V8h5v1H6.2C4.5 9 3 10.6 3 13s1.5 4 3.2 4H8v-2.2C8 12.5 9.5 11 11.7 11h4.6c1.6 0 2.7-1.1 2.7-2.7V6.2C19 4.2 15.8 3 12 3Z" />
        <path d="M9 6.2h.01" />
        <path d="M12 21c2.8 0 4.5-1.2 4.5-3.2V16h-5v-1h6.3c1.7 0 3.2-1.6 3.2-4s-1.5-4-3.2-4H16v2.2C16 11.5 14.5 13 12.3 13H7.7C6.1 13 5 14.1 5 15.7v2.1C5 19.8 8.2 21 12 21Z" />
        <path d="M15 17.8h-.01" />
      </svg>
    );
  }
  if (name === "terminal") {
    return (
      <svg {...common}>
        <path d="m4 17 6-6-6-6" />
        <path d="M12 19h8" />
      </svg>
    );
  }
  if (name === "database") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </svg>
    );
  }
  if (name === "rocket") {
    return (
      <svg {...common}>
        <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1Z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z" />
        <path d="M9 12H4s.5-3 2-4c1.7-1.1 5 0 5 0" />
        <path d="M12 15v5s3-.5 4-2c1.1-1.7 0-5 0-5" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg {...common}>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="m8 6-6 6 6 6" />
      <path d="m16 6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f2f1ee]">
      <AnimatePresence>
        <div
          key="hero"
          className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#f2f1ee]"
          style={{
            background:
              "radial-gradient(1200px 600px at 50% 35%, #faf9f7 0%, #f2f1ee 55%, #e9e8e4 100%)",
          }}
        >
          {/* Orbit animation around hero text */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            {ORBIT_RINGS.map((ring, ringIndex) => (
              <div
                key={ringIndex}
                className={cn("orbit-ring", ring.dashed && "orbit-ring-dashed")}
                style={{
                  width: ring.size,
                  height: ring.size,
                  boxShadow:
                    ringIndex === 0
                      ? "0 0 80px rgba(45,129,255,0.10) inset"
                      : ringIndex === 1
                        ? "0 0 120px rgba(45,129,255,0.07) inset"
                        : "none",
                }}
              >
                <div
                  className={cn("orbit-rotor", ring.reverse && "orbit-rotor-reverse")}
                  style={{ "--orbit-duration": ring.duration } as CSSProperties}
                >
                  {ring.icons.map((icon, iconIndex) => {
                    const angle = (360 / ring.icons.length) * iconIndex;
                    return (
                      <div
                        key={`${ringIndex}-${iconIndex}`}
                        className="absolute inset-0"
                        style={{ transform: `rotate(${angle}deg)` }}
                      >
                        <div
                          className={cn(
                            "orbit-node absolute left-1/2 top-0",
                            ring.accent && iconIndex === 0 && "orbit-node-accent",
                          )}
                          style={{ "--orbit-duration": ring.duration } as CSSProperties}
                        >
                          <span className="orbit-node-inner">
                            <OrbitIcon name={icon} />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="orbit-dot" />
              </div>
            ))}
          </div>

          {/* Grid + top/bottom hairlines like getartcraft.com */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(16,16,20,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(16,16,20,0.06) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage: "radial-gradient(ellipse at center, black 25%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 25%, transparent 75%)",
            }}
          />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#101014]/15 bg-[#faf9f7]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#101014]/70 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff] shadow-[0_0_10px_rgba(45,129,255,0.8)]" />
                Python Training Â· Ranchi
              </div>
              <h1 className="mb-6 text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-[#101014] sm:text-6xl lg:text-7xl xl:text-8xl">
                <span className="block">
                  Master <span className="text-[#2d81ff]">Python</span>
                </span>
                <span className="block text-[#101014]/70">in Ranchi</span>
              </h1>

              <p className="mx-auto mb-10 max-w-2xl text-balance text-base leading-relaxed text-[#101014]/60 sm:text-lg md:text-xl">
                Comprehensive Python programming training from basic syntax to advanced frameworks. Join thousands of students and accelerate your career.
              </p>

              <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/courses"
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center gap-2 rounded-none bg-[#101014] px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d81ff] focus-visible:ring-offset-2",
                  )}
                >
                  View Courses
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center rounded-none border border-[#101014]/30 bg-[#faf9f7] px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors duration-150 hover:border-transparent hover:bg-[#101014] hover:text-[#f2f1ee] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d81ff] focus-visible:ring-offset-2",
                  )}
                >
                  About Us
                </Link>
              </div>

              <div className="mx-auto mt-12 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                <div className="group cursor-pointer rounded-none border border-[#101014]/15 bg-[#faf9f7]/85 p-5 text-center backdrop-blur-sm transition-colors duration-150 hover:border-[#2d81ff]/60">
                  <div className="flex h-12 items-center justify-center text-[#101014]/70 transition-colors group-hover:text-[#2d81ff]">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253a1 1 0 01.897.393l4.548 1.433a1 1 0 01-.305 1.418l-4.548 1.433a1 1 0 01-.795-.05l4.218-4.186a1 1 0 01.102.852l-4.218 4.185a1 1 0 01-.796 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.05a1 1 0 01-.897-.393l-4.548-1.433a1 1 0 01.305-1.418l4.548-1.433a1 1 0 01.795 0l4.548 1.433a1 1 0 01-.305 1.418l-4.548 1.433zm0 0z" />
                    </svg>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#101014] sm:text-lg">Beginner to Advanced</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#101014]/55">Start from scratch or level up your skills</p>
                </div>

                <div className="group cursor-pointer rounded-none border border-[#101014]/15 bg-[#faf9f7]/85 p-5 text-center backdrop-blur-sm transition-colors duration-150 hover:border-[#2d81ff]/60">
                  <div className="flex h-12 items-center justify-center text-[#101014]/70 transition-colors group-hover:text-[#2d81ff]">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0a2 2 0 012 2h2a2 2 0 012-2m0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14m0-7l3 3h9a2 2 0 002-2v-6l-3-3zm-6 3h6m4-6v6m0-6h6m-6 3l-3 3m3-3l3-3" />
                    </svg>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#101014] sm:text-lg">Hands-on Projects</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#101014]/55">Build real-world Python projects</p>
                </div>

                <div className="group cursor-pointer rounded-none border border-[#101014]/15 bg-[#faf9f7]/85 p-5 text-center backdrop-blur-sm transition-colors duration-150 hover:border-[#2d81ff]/60">
                  <div className="flex h-12 items-center justify-center text-[#101014]/70 transition-colors group-hover:text-[#2d81ff]">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16l-4 4L7 9m3-3m10 3L21 12m0 0l-4-4m4 4H7m6 4v12a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h6a2 2 0 012 2v10m5 5a2 2 0 012 2h2m0 0a2 2 0 01-2 2h-2m0 0A2 2 0 019 10a2 2 0 012-2h2m-3-8v6a2 2 0 002 2h2a2 2 0 002-2v-6a2 2 0 00-2-2H8a2 2 0 00-2 2v6" />
                    </svg>
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-[#101014] sm:text-lg">Job-Ready Skills</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#101014]/55">Skills that employers want</p>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#101014]/40">
                <span>Open source curriculum</span>
                <span>No subscription required</span>
                <span>macOS Â· Windows Â· Linux</span>
              </div>
            </div>
          </div>
        </div>
      </AnimatePresence>

      {/* Stats section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.1, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">500+</div>
              <div className="text-sm text-gray-500 mt-1">Students Trained</div>
            </motion.div>

            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.2, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">15</div>
              <div className="text-sm text-gray-500 mt-1">Courses Offered</div>
            </motion.div>

            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.3, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">98%</div>
              <div className="text-sm text-gray-500 mt-1">Placement Rate</div>
            </motion.div>

            <motion.div
              className="rounded-lg border border-border p-6 text-center"
              animate={{ transition: { duration: 0.5, delay: 0.4, staggerChildren: 0.2 } }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary">20+</div>
              <div className="text-sm text-gray-500 mt-1">Experienced Trainers</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses lineup section */}
      <section id="courses" className="course-lineup relative bg-[#f2f1ee] text-[#101014]">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[#101014]/15" />
        <div className="relative mx-auto max-w-[1280px] border-x border-[#101014]/15">
          <span aria-hidden="true" className="tick tick-half -left-[6px] -top-[5px] z-[31]" />
          <span aria-hidden="true" className="tick tick-half -right-[5px] -top-[5px] z-[31]" />

          <div className="sticky top-12 z-30 border-y border-[#101014]/15 bg-[#f2f1ee]/60 backdrop-blur-md">
            <div className="flex items-center justify-between gap-4 px-6 py-3 md:px-10">
              <p className="hud-label text-[#101014]/60">
                <span className="text-[#101014]/40">02</span>
                <span aria-hidden="true" className="mx-2 text-[#101014]/40">/</span>
                Course lineup
              </p>
              <p className="hud-label hidden text-[#101014]/40 sm:block">Pick a course to explore</p>
            </div>
          </div>

          <div className="px-6 py-14 md:px-10 md:py-20">
            <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
              <div className="min-w-0">
                <h2 className="display-title max-w-3xl text-4xl leading-[1.02] text-black sm:text-5xl md:text-6xl">
                  Six courses. <span className="text-[#2d81ff]">One craft.</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#101014]/60">
                  From your first line of Python to production-ready web apps, data science and machine learning — structured, hands-on training built for Ranchi&apos;s next generation of developers.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start">
                <Link
                  href="/courses"
                  className="inline-flex h-12 w-fit items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
                >
                  View All Courses
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex h-12 w-fit items-center justify-center gap-2 border border-[#101014]/40 bg-[#f2f1ee] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors hover:border-transparent hover:bg-[#101014] hover:text-[#f2f1ee]"
                >
                  Talk to a Mentor
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-px border-t border-[#101014]/15 bg-[#101014]/15 sm:grid-cols-2 xl:grid-cols-3">
            {COURSES.map((course, index) => (
              <CourseLineupCard key={course.slug} course={course} index={index} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

interface Course {
  slug: string;
  category: string;
  title: string;
  titleAccent: string;
  description: string;
  level: string;
  duration: string;
  rating: string;
  students: string;
  accent: string;
  accentInk: string;
  icon: string;
  code: string[];
}

const COURSES: Course[] = [
  {
    slug: "python-programming-basics",
    category: "Beginner Track",
    title: "Python",
    titleAccent: "Basics",
    description: "Learn Python fundamentals including variables, control structures, functions, and object-oriented programming.",
    level: "Beginner",
    duration: "6 weeks",
    rating: "4.8",
    students: "200+ students",
    accent: "#2f7bf5",
    accentInk: "#1a5bc4",
    icon: "code",
    code: ['def greet(name):', '    return f"Hello, {name}!"', '', 'print(greet("Ranchi"))'],
  },
  {
    slug: "python-web-development-flask",
    category: "Web Development",
    title: "Python",
    titleAccent: "Flask",
    description: "Build dynamic web applications using Flask framework, APIs, and database integration.",
    level: "Intermediate",
    duration: "8 weeks",
    rating: "4.7",
    students: "150+ students",
    accent: "#e8573f",
    accentInk: "#b83a24",
    icon: "terminal",
    code: ['from flask import Flask', 'app = Flask(__name__)', '', '@app.route("/courses")', 'def courses():', '    return render_template("index.html")'],
  },
  {
    slug: "data-science-with-python",
    category: "Data & Analytics",
    title: "Data",
    titleAccent: "Science",
    description: "Data analysis, visualization, machine learning, and pandas for data science projects.",
    level: "Intermediate",
    duration: "12 weeks",
    rating: "4.9",
    students: "180+ students",
    accent: "#f2a516",
    accentInk: "#8a5800",
    icon: "chart",
    code: ['import pandas as pd', 'df = pd.read_csv("data.csv")', '', 'summary = df.groupby("city").mean()', 'summary.plot(kind="bar")'],
  },
  {
    slug: "python-automation-scripting",
    category: "Scripting & Automation",
    title: "Python",
    titleAccent: "Automation",
    description: "Automate repetitive tasks, file handling, web scraping, and system administration.",
    level: "Beginner",
    duration: "4 weeks",
    rating: "4.6",
    students: "120+ students",
    accent: "#14a9c4",
    accentInk: "#0b6f82",
    icon: "terminal",
    code: ['from pathlib import Path', '', 'for file in Path("docs").glob("*.pdf"):', '    organize(file)', '    print(f"Moved {file.name}")'],
  },
  {
    slug: "advanced-django-framework",
    category: "Backend Engineering",
    title: "Django",
    titleAccent: "Framework",
    description: "Build robust web applications with Django ORM, authentication, REST APIs, and deployment.",
    level: "Advanced",
    duration: "10 weeks",
    rating: "4.8",
    students: "100+ students",
    accent: "#8b5cf6",
    accentInk: "#6a3fd6",
    icon: "database",
    code: ['class Course(models.Model):', '    title = models.CharField(max_length=120)', '    level = models.IntegerField(default=1)', '', '    def __str__(self):', '        return self.title'],
  },
  {
    slug: "python-for-machine-learning",
    category: "AI & Machine Learning",
    title: "Machine",
    titleAccent: "Learning",
    description: "Scikit-learn, model training, evaluation, and deployment of ML models.",
    level: "Advanced",
    duration: "12 weeks",
    rating: "4.9",
    students: "80+ students",
    accent: "#e0368f",
    accentInk: "#b0206c",
    icon: "spark",
    code: ['from sklearn.ensemble import RandomForestClassifier', '', 'model = RandomForestClassifier()', 'model.fit(X_train, y_train)', 'score = model.score(X_test, y_test)'],
  },
];

function CourseLineupCard({ course, index }: { course: Course; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const tags = [course.level, course.duration, `★ ${course.rating}`, course.students];

  return (
    <Link
      href="/courses"
      className="group relative flex h-full min-h-[660px] flex-col bg-[#f2f1ee]"
      style={{ "--app": course.accent, "--app-ink": course.accentInk } as CSSProperties}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: course.accent }}
      />

      <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-6 py-3">
        <span
          className="hud-label px-2 py-1 font-bold text-black"
          style={{ backgroundColor: course.accent }}
        >
          {number}
        </span>
        <p className="hud-label truncate text-[#101014]/40">{course.category}</p>
      </div>

      <div className="relative h-[260px] overflow-hidden border-b border-[#101014]/15 bg-[#e9e8e4] sm:h-[300px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{
            background: `linear-gradient(135deg, ${course.accent}26 0%, transparent 48%), radial-gradient(circle at 85% 15%, ${course.accent}33 0%, transparent 42%)`,
          }}
        >
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(rgba(16,16,20,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(16,16,20,0.08) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <div className="absolute inset-x-5 bottom-0 top-6 overflow-hidden border border-[#101014]/15 bg-[#faf9f7] shadow-[0_14px_34px_rgba(16,16,20,0.14)]">
            <div className="flex items-center gap-1.5 border-b border-[#101014]/12 px-3 py-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: course.accent }} />
              <span className="h-2 w-2 rounded-full bg-[#101014]/15" />
              <span className="h-2 w-2 rounded-full bg-[#101014]/15" />
              <span className="ml-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#101014]/40">
                {course.slug}.py
              </span>
            </div>
            <pre className="overflow-hidden px-3 py-3 font-mono text-[10px] leading-[1.75] sm:text-[11px]">
              {course.code.map((line, i) => (
                <div key={i} className="flex gap-3 whitespace-pre">
                  <span className="w-4 shrink-0 select-none text-right text-[#101014]/25">{i + 1}</span>
                  <code>
                    {highlightCodeLine(line, course.accent, course.accentInk)}
                  </code>
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-8 pt-0 md:px-8 md:pb-10">
        <div
          className="relative -mt-9 flex h-[72px] w-[72px] items-center justify-center text-white shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1 [&_svg]:h-8 [&_svg]:w-8"
          style={{ backgroundColor: course.accent }}
        >
          <OrbitIcon name={course.icon} />
        </div>

        <h3 className="mt-4 leading-none">
          <span className="display-title text-3xl text-black">
            {course.title}
            <span style={{ color: course.accentInk }}>{course.titleAccent}</span>
          </span>
        </h3>
        <p className="mt-3 leading-relaxed text-[#101014]/60">{course.description}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {tags.map((tag, i) => (
            <div
              key={tag}
              className="flex w-fit items-center gap-1 border border-[#101014]/15 bg-[#e9e8e4] px-1.5 py-px font-mono text-[10px] font-medium uppercase tracking-[0.1em]"
              style={{ color: i === 0 ? course.accentInk : "rgba(16,16,20,0.55)" }}
            >
              {tag}
            </div>
          ))}
        </div>

        <span className="hud-label mt-auto flex items-center gap-1.5 pt-6 text-[#101014]/60 transition-colors group-hover:text-[#101014]">
          Explore {course.title}
          {course.titleAccent}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

function highlightCodeLine(line: string, accent: string, accentInk: string) {
  if (!line) return "\u00a0";
  const keywords = /^(def|return|import|from|class|for|in|if|else|print)$/;
  const tokens = line.split(/(#[^\n]*|"[^"]*"|'[^']*'|\b(?:def|return|import|from|class|for|in|if|else|print)\b|\b\d+\b)/g);

  return tokens.map((token, i) => {
    if (!token) return null;
    if (token.startsWith("#")) {
      return (
        <span key={i} className="italic text-[#101014]/35">
          {token}
        </span>
      );
    }
    if (token.startsWith('"') || token.startsWith("'")) {
      return (
        <span key={i} style={{ color: accentInk }}>
          {token}
        </span>
      );
    }
    if (/^\d+$/.test(token)) {
      return (
        <span key={i} style={{ color: accentInk }}>
          {token}
        </span>
      );
    }
    if (keywords.test(token)) {
      return (
        <span key={i} className="font-semibold" style={{ color: accent }}>
          {token}
        </span>
      );
    }
    return (
      <span key={i} className="text-[#101014]/75">
        {token}
      </span>
    );
  });
}
