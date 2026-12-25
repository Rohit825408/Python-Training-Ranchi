"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAdminSession } from "@/lib/auth";
import type { AdminUser } from "@/lib/auth";

const summaryData = [
  {
    title: "Total Students",
    value: "5,243",
    change: "+12%",
    note: "vs last month",
    accent: "#2f7bf5",
    icon: "students",
  },
  {
    title: "Active Courses",
    value: "06",
    change: "+3",
    note: "tracks live",
    accent: "#e8573f",
    icon: "courses",
  },
  {
    title: "New Enquiries",
    value: "47",
    change: "+8",
    note: "this month",
    accent: "#f2a516",
    icon: "enquiries",
  },
  {
    title: "Blog Posts",
    value: "06",
    change: "+2",
    note: "published",
    accent: "#8b5cf6",
    icon: "blogs",
  },
];

const enrollments = [
  { month: "Jan", value: 42 },
  { month: "Feb", value: 58 },
  { month: "Mar", value: 51 },
  { month: "Apr", value: 72 },
  { month: "May", value: 66 },
  { month: "Jun", value: 85 },
  { month: "Jul", value: 94 },
];

const courseMix = [
  { label: "Beginner", count: 2, total: 6, color: "#2f7bf5" },
  { label: "Intermediate", count: 2, total: 6, color: "#f2a516" },
  { label: "Advanced", count: 2, total: 6, color: "#8b5cf6" },
];

const recentActivities = [
  {
    title: "New course enrolment",
    description: "John Doe enrolled in Python Programming Basics",
    time: "2 hours ago",
    accent: "#2f7bf5",
  },
  {
    title: "Blog post published",
    description: "Python Trends to Watch in 2024 went live",
    time: "5 hours ago",
    accent: "#8b5cf6",
  },
  {
    title: "Course updated",
    description: "Advanced Django Framework syllabus updated",
    time: "1 day ago",
    accent: "#e8573f",
  },
  {
    title: "New enquiry received",
    description: "Carol is looking for Data Science training",
    time: "2 days ago",
    accent: "#f2a516",
  },
];

const recentEnquiries = [
  { name: "Alice Johnson", course: "Python Programming Basics", status: "new", date: "Jan 15, 2024" },
  { name: "Bob Smith", course: "Advanced Django Framework", status: "contacted", date: "Jan 14, 2024" },
  { name: "Carol Davids", course: "Data Science with Python", status: "new", date: "Jan 13, 2024" },
];

function StatIcon({ name }: { name: string }) {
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
  if (name === "students") {
    return (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }
  if (name === "courses") {
    return (
      <svg {...common}>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    );
  }
  if (name === "enquiries") {
    return (
      <svg {...common}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h5" />
    </svg>
  );
}

function statusStyle(status: string) {
  if (status === "new") return "border-[#2d81ff]/30 bg-[#2d81ff]/10 text-[#1a5bc4]";
  if (status === "contacted") return "border-[#f2a516]/40 bg-[#f2a516]/10 text-[#8a5800]";
  if (status === "enrolled") return "border-emerald-500/30 bg-emerald-500/10 text-emerald-700";
  return "border-[#101014]/15 bg-[#e9e8e4] text-[#101014]/50";
}

export default function AdminDashboardPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const maxEnrollment = Math.max(...enrollments.map((item) => item.value));

  useEffect(() => {
    setUser(getAdminSession());
  }, []);

  const firstName = user?.name?.split(" ")[0] ?? "Admin";

  return (
    <div className="mx-auto max-w-[1400px]">
      {/* Page heading */}
      <div className="flex flex-col gap-5 border-b border-[#101014]/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="hud-label text-[#101014]/40">Overview · {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
          <h1 className="display-title mt-2 text-3xl leading-[1.02] text-black sm:text-4xl">
            Welcome back, <span className="text-[#2d81ff]">{firstName}.</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#101014]/55 sm:text-base">
            Here&apos;s an overview of your website activity, courses and recent enquiries.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/courses"
            className="inline-flex h-11 items-center justify-center gap-2 bg-[#101014] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Add Course
          </Link>
          <Link
            href="/admin/blogs"
            className="inline-flex h-11 items-center justify-center border border-[#101014]/25 bg-[#faf9f7] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#101014] transition-colors hover:border-[#101014]"
          >
            New Blog Post
          </Link>
        </div>
      </div>

      {/* Summary stats */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryData.map((item) => (
          <div
            key={item.title}
            className="group relative border border-[#101014]/15 bg-[#faf9f7] p-5 transition-colors hover:border-[#101014]/35"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
              style={{ backgroundColor: item.accent }}
            />
            <div className="flex items-center justify-between gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center text-white"
                style={{ backgroundColor: item.accent }}
              >
                <StatIcon name={item.icon} />
              </span>
              <span className="hud-label border border-emerald-600/25 bg-emerald-500/10 px-2 py-1 text-emerald-700">
                {item.change}
              </span>
            </div>
            <p className="hud-label mt-5 text-[#101014]/45">{item.title}</p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <span className="display-title text-4xl text-black">{item.value}</span>
              <span className="pb-1 text-xs text-[#101014]/40">{item.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="border border-[#101014]/15 bg-[#faf9f7]">
          <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-5 py-3">
            <p className="hud-label text-[#101014]/55">Enrollment overview</p>
            <p className="hud-label text-[#101014]/35">Last 7 months</p>
          </div>
          <div className="px-5 pb-5 pt-7">
            <div className="flex h-52 items-end gap-2 sm:gap-4">
              {enrollments.map((item) => (
                <div key={item.month} className="group flex h-full flex-1 flex-col justify-end gap-2">
                  <div
                    className="relative w-full bg-[#e9e8e4] transition-colors group-hover:bg-[#2d81ff]/20"
                    style={{ height: `${(item.value / maxEnrollment) * 100}%` }}
                  >
                    <div
                      className="absolute inset-x-0 bottom-0 bg-[#101014] transition-colors group-hover:bg-[#2d81ff]"
                      style={{ height: "100%" }}
                    />
                    <span className="hud-label absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-[#101014]/45 opacity-0 transition-opacity group-hover:opacity-100">
                      {item.value}
                    </span>
                  </div>
                  <span className="hud-label text-center text-[10px] text-[#101014]/40">{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-[#101014]/15 bg-[#faf9f7]">
          <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-5 py-3">
            <p className="hud-label text-[#101014]/55">Course mix</p>
            <p className="hud-label text-[#101014]/35">By level</p>
          </div>
          <div className="space-y-5 px-5 py-6">
            {courseMix.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#101014]/70">{item.label}</span>
                  <span className="hud-label text-[#101014]/40">{item.count} courses</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-[#e9e8e4]">
                  <div
                    className="h-full"
                    style={{
                      width: `${(item.count / item.total) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
            <div className="border-t border-[#101014]/15 pt-5">
              <div className="flex items-center justify-between gap-4">
                <span className="hud-label text-[#101014]/40">Total active tracks</span>
                <span className="display-title text-2xl text-black">06</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity + quick actions */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="border border-[#101014]/15 bg-[#faf9f7]">
          <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-5 py-3">
            <p className="hud-label text-[#101014]/55">Recent activity</p>
            <span className="hud-label flex items-center gap-1.5 text-[#101014]/35">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
              Live feed
            </span>
          </div>
          <div className="divide-y divide-[#101014]/10">
            {recentActivities.map((activity) => (
              <div key={activity.title} className="flex items-start gap-3 px-5 py-4">
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center"
                  style={{ backgroundColor: `${activity.accent}1f`, color: activity.accent }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#101014]">{activity.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#101014]/50">{activity.description}</p>
                </div>
                <span className="hud-label hidden shrink-0 text-[#101014]/35 sm:block">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="border border-[#101014]/15 bg-[#faf9f7] p-5">
            <p className="hud-label text-[#101014]/55">Quick actions</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { href: "/admin/courses", label: "Manage Courses" },
                { href: "/admin/blogs", label: "Write a Blog" },
                { href: "/admin/enquiries", label: "View Enquiries" },
                { href: "/admin/contacts", label: "Submissions" },
              ].map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center justify-between gap-2 border border-[#101014]/15 bg-[#f2f1ee] px-3 py-3 text-xs font-semibold text-[#101014]/70 transition-colors hover:border-[#101014] hover:bg-[#101014] hover:text-[#f2f1ee]"
                >
                  {action.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <div className="border border-[#101014]/15 bg-[#101014] p-5 text-[#f2f1ee]">
            <p className="hud-label text-[#f2f1ee]/40">System status</p>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="display-title text-2xl">All systems normal</span>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#2d81ff] shadow-[0_0_12px_rgba(45,129,255,0.9)]" />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#f2f1ee]/50">
              Frontend, API client and admin session are running smoothly.
            </p>
          </div>
        </div>
      </div>

      {/* Latest enquiries table */}
      <div className="mt-5 border border-[#101014]/15 bg-[#faf9f7]">
        <div className="flex items-center justify-between gap-4 border-b border-[#101014]/15 px-5 py-3">
          <p className="hud-label text-[#101014]/55">Latest enquiries</p>
          <Link href="/admin/enquiries" className="hud-label text-[#2d81ff] transition-opacity hover:opacity-75">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="border-b border-[#101014]/10">
                <th className="hud-label px-5 py-3 text-[#101014]/35">Name</th>
                <th className="hud-label px-5 py-3 text-[#101014]/35">Interested course</th>
                <th className="hud-label px-5 py-3 text-[#101014]/35">Status</th>
                <th className="hud-label px-5 py-3 text-right text-[#101014]/35">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101014]/10">
              {recentEnquiries.map((enquiry) => (
                <tr key={enquiry.name} className="transition-colors hover:bg-[#f2f1ee]">
                  <td className="px-5 py-3.5 text-sm font-semibold text-[#101014]">{enquiry.name}</td>
                  <td className="px-5 py-3.5 text-sm text-[#101014]/55">{enquiry.course}</td>
                  <td className="px-5 py-3.5">
                    <span className={`hud-label inline-flex border px-2 py-1 ${statusStyle(enquiry.status)}`}>
                      {enquiry.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-xs text-[#101014]/40">{enquiry.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
