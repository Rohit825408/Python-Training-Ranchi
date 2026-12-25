"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHero } from "@/components/website/page-hero";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  date: string;
  readingTime: string;
  category: string;
  accent: string;
  accentInk: string;
  glyph: "code" | "terminal" | "chart" | "bolt" | "spark" | "layers";
}

const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Python Trends to Watch in 2024",
    slug: "python-trends-2024",
    excerpt: "Discover the latest Python trends and technologies that will shape the development landscape this year, from type hints to AI integration.",
    author: "Priya Singh",
    date: "February 15, 2024",
    readingTime: "8 min read",
    category: "Development",
    accent: "#2f7bf5",
    accentInk: "#1a5bc4",
    glyph: "code",
  },
  {
    id: "2",
    title: "Building Your First Flask API",
    slug: "building-first-flask-api",
    excerpt: "A step-by-step guide to creating a RESTful API with Flask, from project setup to deployment on PythonAnywhere.",
    author: "Rohit Sharma",
    date: "January 20, 2024",
    readingTime: "12 min read",
    category: "Web Development",
    accent: "#e8573f",
    accentInk: "#b83a24",
    glyph: "terminal",
  },
  {
    id: "3",
    title: "Python Data Visualization Handbook",
    slug: "python-data-visualization-handbook",
    excerpt: "Master data visualization with Python using Matplotlib, Seaborn, and Plotly. Create stunning charts and interactive dashboards.",
    author: "Amit Patel",
    date: "December 10, 2023",
    readingTime: "15 min read",
    category: "Data Science",
    accent: "#f2a516",
    accentInk: "#8a5800",
    glyph: "chart",
  },
  {
    id: "4",
    title: "Automating Routine Tasks with Python",
    slug: "automating-routine-tasks",
    excerpt: "Learn how to automate repetitive daily tasks using Python scripts. From file management to web scraping, boost your productivity.",
    author: "Neha Roy",
    date: "November 2, 2023",
    readingTime: "6 min read",
    category: "Productivity",
    accent: "#14a9c4",
    accentInk: "#0b6f82",
    glyph: "bolt",
  },
  {
    id: "5",
    title: "Introduction to Machine Learning with Scikit-Learn",
    slug: "machine-learning-scikit-learn",
    excerpt: "Get started with machine learning in Python using Scikit-Learn. From data preprocessing to model evaluation and deployment.",
    author: "Dr. Singh",
    date: "October 18, 2023",
    readingTime: "20 min read",
    category: "Machine Learning",
    accent: "#e0368f",
    accentInk: "#b0206c",
    glyph: "spark",
  },
  {
    id: "6",
    title: "Python Best Practices and Patterns",
    slug: "python-best-practices",
    excerpt: "Writing clean, maintainable, and Pythonic code. Learn the best practices and design patterns every Python developer should know.",
    author: "Priya Singh",
    date: "September 5, 2023",
    readingTime: "10 min read",
    category: "Development",
    accent: "#8b5cf6",
    accentInk: "#6a3fd6",
    glyph: "layers",
  },
];

const CATEGORIES = [
  "Development",
  "Web Development",
  "Data Science",
  "Productivity",
  "Machine Learning",
];

export default function BlogPage() {
  const [filterCategory, setFilterCategory] = useState<string | null>(null);

  const filteredPosts =
    filterCategory === null
      ? MOCK_BLOG_POSTS
      : MOCK_BLOG_POSTS.filter((post) => post.category === filterCategory);

  const featured = MOCK_BLOG_POSTS[0];

  return (
    <main className="min-h-screen bg-[#f2f1ee] text-[#101014]">
      <PageHero
        index="03"
        label="Blog"
        meta="Articles · Tutorials · Insights"
        title={
          <>
            Ideas, code
            <br />
            <span className="text-[#2d81ff]">&amp; craft.</span>
          </>
        }
        description="Read our latest articles about Python programming, tutorials, and industry insights — written by the mentors who teach at Python Training Ranchi."
        aside={
          <Link
            href={`/blog/${featured.slug}`}
            className="group block border border-[#101014]/15 bg-[#faf9f7] shadow-[0_18px_50px_rgba(16,16,20,0.08)] transition-colors hover:border-[#101014]/40"
          >
            <div
              className="relative flex h-36 items-end overflow-hidden border-b border-[#101014]/15 p-5"
              style={{
                background: `linear-gradient(135deg, ${featured.accent}30 0%, transparent 55%), radial-gradient(circle at 82% 20%, ${featured.accent}3d 0%, transparent 45%), #e9e8e4`,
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
              <span
                className="hud-label relative z-10 px-2 py-1 font-bold text-black"
                style={{ backgroundColor: featured.accent }}
              >
                Featured
              </span>
              <span className="display-title relative z-10 ml-auto text-5xl text-[#101014]/15">
                01
              </span>
            </div>
            <div className="p-5">
              <p className="hud-label text-[#101014]/40">
                {featured.category}
                <span aria-hidden="true" className="mx-2">/</span>
                {featured.readingTime}
              </p>
              <h2 className="display-title mt-3 text-2xl leading-tight text-black transition-colors group-hover:text-[#2d81ff]">
                {featured.title}
              </h2>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#101014]/15 pt-4">
                <p className="hud-label text-[#101014]/40">
                  {featured.author} · {featured.date}
                </p>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#101014]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </div>
            </div>
          </Link>
        }
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#journal"
            className="inline-flex h-12 items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
          >
            Read Latest
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14" />
              <path d="m19 12-7 7-7-7" />
            </svg>
          </a>
          <Link
            href="/courses"
            className="inline-flex h-12 items-center justify-center border border-[#101014]/40 bg-[#f2f1ee] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors hover:border-transparent hover:bg-[#101014] hover:text-[#f2f1ee]"
          >
            Explore Courses
          </Link>
        </div>
      </PageHero>

      <div id="journal" className="mx-auto max-w-[1280px] border-x border-[#101014]/15">
        <div className="sticky top-12 z-30 border-b border-[#101014]/15 bg-[#f2f1ee]/70 backdrop-blur-md">
          <div className="flex flex-col gap-3 px-6 py-3 md:flex-row md:items-center md:justify-between md:px-10">
            <p className="hud-label text-[#101014]/60">
              <span className="text-[#101014]/40">01</span>
              <span aria-hidden="true" className="mx-2 text-[#101014]/40">/</span>
              The journal
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilterCategory(null)}
                className={`hud-label inline-flex items-center gap-1.5 border px-3 py-1.5 transition-colors ${
                  filterCategory === null
                    ? "border-[#101014] bg-[#101014] text-[#f2f1ee]"
                    : "border-[#101014]/15 bg-[#faf9f7] text-[#101014]/60 hover:border-[#101014]/40 hover:text-[#101014]"
                }`}
              >
                All Articles
                <span className={filterCategory === null ? "text-[#f2f1ee]/50" : "text-[#101014]/35"}>
                  {MOCK_BLOG_POSTS.length}
                </span>
              </button>
              {CATEGORIES.map((category) => {
                const count = MOCK_BLOG_POSTS.filter((post) => post.category === category).length;
                const active = filterCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilterCategory(category)}
                    className={`hud-label inline-flex items-center gap-1.5 border px-3 py-1.5 transition-colors ${
                      active
                        ? "border-[#101014] bg-[#101014] text-[#f2f1ee]"
                        : "border-[#101014]/15 bg-[#faf9f7] text-[#101014]/60 hover:border-[#101014]/40 hover:text-[#101014]"
                    }`}
                  >
                    {category}
                    <span className={active ? "text-[#f2f1ee]/50" : "text-[#101014]/35"}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 sm:[&>*:nth-child(2n)]:border-r-0 xl:grid-cols-3 xl:[&>*:nth-child(2n)]:border-r xl:[&>*:nth-child(3n)]:border-r-0">
          {filteredPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const initials = post.author
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative flex h-full min-h-[540px] flex-col border-b border-[#101014]/15 bg-[#f2f1ee] sm:border-r sm:border-[#101014]/15"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: post.accent }}
      />

      <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-6 py-3">
        <span
          className="hud-label px-2 py-1 font-bold text-black"
          style={{ backgroundColor: post.accent }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="hud-label truncate text-[#101014]/40">{post.category}</p>
      </div>

      <div className="relative h-[230px] overflow-hidden border-b border-[#101014]/15 bg-[#e9e8e4]">
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{
            background: `linear-gradient(135deg, ${post.accent}2e 0%, transparent 55%), radial-gradient(circle at 82% 18%, ${post.accent}40 0%, transparent 45%)`,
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
          <span className="display-title absolute bottom-3 left-5 select-none text-[92px] leading-none text-[#101014]/10">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="absolute right-5 top-5 flex h-14 w-14 items-center justify-center text-white shadow-[0_8px_20px_rgba(16,16,20,0.18)] transition-transform duration-300 group-hover:-translate-y-1"
            style={{ backgroundColor: post.accent }}
          >
            <BlogGlyph glyph={post.glyph} />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-7 pt-6 md:px-7">
        <p className="hud-label flex items-center gap-2 text-[#101014]/40">
          {post.readingTime}
          <span className="h-1 w-1 rounded-full bg-[#101014]/25" />
          {post.date}
        </p>
        <h2 className="display-title mt-3 text-2xl leading-tight text-black transition-colors group-hover:text-[#101014]/70">
          {post.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#101014]/55 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#101014]/15 pt-5">
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center font-mono text-[10px] font-bold text-white"
              style={{ backgroundColor: post.accent }}
            >
              {initials}
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight text-[#101014]">{post.author}</p>
              <p className="hud-label mt-0.5 text-[#101014]/40">Author</p>
            </div>
          </div>
          <span className="hud-label flex items-center gap-1.5 text-[#101014]/50 transition-colors group-hover:text-[#101014]">
            Read
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

function BlogGlyph({ glyph }: { glyph: BlogPost["glyph"] }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (glyph === "code") {
    return (
      <svg {...common}>
        <path d="m8 6-6 6 6 6" />
        <path d="m16 6 6 6-6 6" />
      </svg>
    );
  }
  if (glyph === "terminal") {
    return (
      <svg {...common}>
        <path d="m4 17 6-6-6-6" />
        <path d="M12 19h8" />
      </svg>
    );
  }
  if (glyph === "chart") {
    return (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20H2" />
      </svg>
    );
  }
  if (glyph === "bolt") {
    return (
      <svg {...common}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    );
  }
  if (glyph === "spark") {
    return (
      <svg {...common}>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  );
}
