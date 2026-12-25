"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/website/page-hero";

type Level = "Beginner" | "Intermediate" | "Advanced";

interface Course {
  id: string;
  title: string;
  titleAccent: string;
  slug: string;
  category: string;
  level: Level;
  duration: string;
  rating: number;
  students: number;
  price: string;
  description: string;
  accent: string;
  accentInk: string;
  code: string[];
}

const MOCK_COURSES: Course[] = [
  {
    id: "1",
    title: "Python",
    titleAccent: "Basics",
    slug: "python-programming-basics",
    category: "Beginner Track",
    level: "Beginner",
    duration: "6 weeks",
    rating: 4.8,
    students: 200,
    price: "Free",
    description: "Learn Python fundamentals including variables, control structures, functions, and object-oriented programming.",
    accent: "#2f7bf5",
    accentInk: "#1a5bc4",
    code: ['def greet(name):', '    return f"Hello, {name}!"', '', 'print(greet("Ranchi"))'],
  },
  {
    id: "2",
    title: "Python",
    titleAccent: "with Flask",
    slug: "python-web-development-flask",
    category: "Web Development",
    level: "Intermediate",
    duration: "8 weeks",
    rating: 4.7,
    students: 150,
    price: "₹8,999",
    description: "Build dynamic web applications using Flask framework, APIs, and database integration.",
    accent: "#e8573f",
    accentInk: "#b83a24",
    code: ['from flask import Flask', 'app = Flask(__name__)', '', '@app.route("/courses")', 'def courses():', '    return render_template("index.html")'],
  },
  {
    id: "3",
    title: "Data",
    titleAccent: "Science",
    slug: "data-science-with-python",
    category: "Data & Analytics",
    level: "Intermediate",
    duration: "12 weeks",
    rating: 4.9,
    students: 180,
    price: "₹12,999",
    description: "Data analysis, visualization, machine learning, and pandas for data science projects.",
    accent: "#f2a516",
    accentInk: "#8a5800",
    code: ['import pandas as pd', 'df = pd.read_csv("data.csv")', '', 'summary = df.groupby("city").mean()', 'summary.plot(kind="bar")'],
  },
  {
    id: "4",
    title: "Python",
    titleAccent: "Automation",
    slug: "python-automation-scripting",
    category: "Scripting & Automation",
    level: "Beginner",
    duration: "4 weeks",
    rating: 4.6,
    students: 120,
    price: "₹5,999",
    description: "Automate repetitive tasks, file handling, web scraping, and system administration.",
    accent: "#14a9c4",
    accentInk: "#0b6f82",
    code: ['from pathlib import Path', '', 'for file in Path("docs").glob("*.pdf"):', '    organize(file)', '    print(f"Moved {file.name}")'],
  },
  {
    id: "5",
    title: "Django",
    titleAccent: "Framework",
    slug: "advanced-django-framework",
    category: "Backend Engineering",
    level: "Advanced",
    duration: "10 weeks",
    rating: 4.8,
    students: 100,
    price: "₹14,999",
    description: "Build robust web applications with Django ORM, authentication, REST APIs, and deployment.",
    accent: "#8b5cf6",
    accentInk: "#6a3fd6",
    code: ['class Course(models.Model):', '    title = models.CharField(max_length=120)', '    level = models.IntegerField(default=1)', '', '    def __str__(self):', '        return self.title'],
  },
  {
    id: "6",
    title: "Machine",
    titleAccent: "Learning",
    slug: "python-for-machine-learning",
    category: "AI & Machine Learning",
    level: "Advanced",
    duration: "12 weeks",
    rating: 4.9,
    students: 80,
    price: "₹16,999",
    description: "Scikit-learn, model training, evaluation, and deployment of ML models.",
    accent: "#e0368f",
    accentInk: "#b0206c",
    code: ['from sklearn.ensemble import RandomForestClassifier', '', 'model = RandomForestClassifier()', 'model.fit(X_train, y_train)', 'score = model.score(X_test, y_test)'],
  },
];

const LEVELS: Array<"all" | Level> = ["all", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [filterLevel, setFilterLevel] = useState<"all" | Level>("all");

  const filteredCourses =
    filterLevel === "all"
      ? MOCK_COURSES
      : MOCK_COURSES.filter((course) => course.level === filterLevel);

  return (
    <main className="min-h-screen bg-[#f2f1ee] text-[#101014]">
      <PageHero
        index="02"
        label="Courses"
        meta="Six tracks · Beginner to advanced"
        title={
          <>
            Learn Python.
            <br />
            <span className="text-[#2d81ff]">Build anything.</span>
          </>
        }
        description="Explore our comprehensive Python course catalog designed for all skill levels. Pick a track, follow a structured path and ship real projects with mentor support."
        aside={
          <div className="border border-[#101014]/15 bg-[#faf9f7] shadow-[0_18px_50px_rgba(16,16,20,0.08)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-5 py-3">
              <p className="hud-label text-[#101014]/60">Catalog overview</p>
              <span className="hud-label flex items-center gap-1.5 text-[#101014]/35">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
                Updated
              </span>
            </div>
            <div className="grid grid-cols-3 gap-px bg-[#101014]/15">
              {[
                { value: "06", label: "Tracks" },
                { value: "4–12", label: "Weeks" },
                { value: "100%", label: "Hands-on" },
              ].map((item) => (
                <div key={item.label} className="bg-[#faf9f7] px-4 py-5 text-center">
                  <div className="display-title text-3xl text-[#101014]">{item.value}</div>
                  <div className="hud-label mt-1.5 text-[#101014]/40">{item.label}</div>
                </div>
              ))}
            </div>
            <div className="border-t border-[#101014]/15 p-4">
              <CodeBlock
                lines={['track = "python"', 'level = "beginner"', 'projects = True']}
                accent="#2f7bf5"
                accentInk="#1a5bc4"
                filename="catalog.py"
              />
            </div>
          </div>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#lineup"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
          >
            Browse Lineup
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center border border-[#101014]/40 bg-[#f2f1ee] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors hover:border-transparent hover:bg-[#101014] hover:text-[#f2f1ee]"
          >
            Talk to a Mentor
          </Link>
        </div>
      </PageHero>

      <div id="lineup" className="mx-auto max-w-[1280px] border-x border-[#101014]/15">
        <div className="sticky top-12 z-30 border-b border-[#101014]/15 bg-[#f2f1ee]/70 backdrop-blur-md">
          <div className="flex flex-col gap-3 px-6 py-3 md:flex-row md:items-center md:justify-between md:px-10">
            <p className="hud-label text-[#101014]/60">
              <span className="text-[#101014]/40">01</span>
              <span aria-hidden="true" className="mx-2 text-[#101014]/40">/</span>
              Course lineup
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {LEVELS.map((level) => {
                const count =
                  level === "all"
                    ? MOCK_COURSES.length
                    : MOCK_COURSES.filter((course) => course.level === level).length;
                const active = filterLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setFilterLevel(level)}
                    className={`hud-label inline-flex items-center gap-1.5 border px-3 py-1.5 transition-colors ${
                      active
                        ? "border-[#101014] bg-[#101014] text-[#f2f1ee]"
                        : "border-[#101014]/15 bg-[#faf9f7] text-[#101014]/60 hover:border-[#101014]/40 hover:text-[#101014]"
                    }`}
                  >
                    {level === "all" ? "All levels" : level}
                    <span className={active ? "text-[#f2f1ee]/50" : "text-[#101014]/35"}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 sm:[&>*:nth-child(2n)]:border-r-0 xl:grid-cols-3 xl:[&>*:nth-child(2n)]:border-r xl:[&>*:nth-child(3n)]:border-r-0">
          {filteredCourses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  const tags = [course.level, course.duration, `★ ${course.rating}`, `${course.students}+ students`];

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group relative flex h-full min-h-[660px] flex-col border-b border-[#101014]/15 bg-[#f2f1ee] sm:border-r sm:border-[#101014]/15"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: course.accent }}
      />

      <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-6 py-3">
        <span className="hud-label px-2 py-1 font-bold text-black" style={{ backgroundColor: course.accent }}>
          {String(index + 1).padStart(2, "0")}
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
          <div className="absolute inset-x-5 bottom-0 top-6">
            <CodeBlock
              lines={course.code}
              accent={course.accent}
              accentInk={course.accentInk}
              filename={`${course.slug}.py`}
              className="h-full"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-8 md:px-8 md:pb-10">
        <div
          className="-mt-9 flex h-[72px] w-[72px] items-center justify-center font-mono text-xl font-bold text-white shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1"
          style={{ backgroundColor: course.accent }}
        >
          {"</>"}
        </div>

        <h2 className="display-title mt-4 text-3xl leading-none text-black">
          {course.title}
          <span style={{ color: course.accentInk }}>{course.titleAccent}</span>
        </h2>
        <p className="mt-3 line-clamp-2 leading-relaxed text-[#101014]/60">{course.description}</p>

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

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <span className="hud-label flex items-center gap-1.5 text-[#101014]/60 transition-colors group-hover:text-[#101014]">
            Explore Course
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </span>
          <span className="display-title text-xl text-[#101014]">{course.price}</span>
        </div>
      </div>
    </Link>
  );
}

function CodeBlock({
  lines,
  accent,
  accentInk,
  filename,
  className = "",
}: {
  lines: string[];
  accent: string;
  accentInk: string;
  filename: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden border border-[#101014]/15 bg-[#faf9f7] shadow-[0_14px_34px_rgba(16,16,20,0.14)] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-[#101014]/12 px-3 py-2">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
        <span className="h-2 w-2 rounded-full bg-[#101014]/15" />
        <span className="h-2 w-2 rounded-full bg-[#101014]/15" />
        <span className="ml-2 truncate font-mono text-[9px] uppercase tracking-[0.12em] text-[#101014]/40">
          {filename}
        </span>
      </div>
      <pre className="overflow-hidden px-3 py-3 font-mono text-[10px] leading-[1.75] sm:text-[11px]">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3 whitespace-pre">
            <span className="w-4 shrink-0 select-none text-right text-[#101014]/25">{i + 1}</span>
            <code>{highlightLine(line, accent, accentInk)}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}

function highlightLine(line: string, accent: string, accentInk: string) {
  if (!line) return "\u00a0";
  const keywords = /^(def|return|import|from|class|for|in|if|else|print)$/;
  const tokens = line.split(/(#[^\n]*|"[^"]*"|'[^']*'|\b(?:def|return|import|from|class|for|in|if|else|print)\b|\b\d+\b)/g);

  return tokens.map((token, i) => {
    if (!token) return null;
    if (token.startsWith("#")) {
      return (
        <span key={i} className="italic text-[#101014]/35">{token}</span>
      );
    }
    if (token.startsWith('"') || token.startsWith("'")) {
      return <span key={i} style={{ color: accentInk }}>{token}</span>;
    }
    if (/^\d+$/.test(token)) {
      return <span key={i} style={{ color: accentInk }}>{token}</span>;
    }
    if (keywords.test(token)) {
      return <span key={i} className="font-semibold" style={{ color: accent }}>{token}</span>;
    }
    return <span key={i} className="text-[#101014]/75">{token}</span>;
  });
}
