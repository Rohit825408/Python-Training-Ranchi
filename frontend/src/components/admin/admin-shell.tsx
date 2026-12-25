"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { clearAdminSession, getAdminSession } from "@/lib/auth";
import type { AdminUser } from "@/lib/auth";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/courses", label: "Courses", icon: "courses" },
  { href: "/admin/blogs", label: "Blogs", icon: "blogs" },
  { href: "/admin/enquiries", label: "Enquiries", icon: "enquiries" },
  { href: "/admin/contacts", label: "Contacts", icon: "contacts" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
] as const;

function NavIcon({ name }: { name: string }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "dashboard") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="7" height="9" />
        <rect x="14" y="3" width="7" height="5" />
        <rect x="14" y="12" width="7" height="9" />
        <rect x="3" y="16" width="7" height="5" />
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
  if (name === "blogs") {
    return (
      <svg {...common}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8" />
        <path d="M8 17h5" />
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
  if (name === "contacts") {
    return (
      <svg {...common}>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1.08-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1.08 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthRoute = pathname === "/admin/login" || pathname === "/admin/register";
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checked, setChecked] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (isAuthRoute) {
      setChecked(true);
      return;
    }
    const session = getAdminSession();
    if (!session) {
      router.replace("/admin/login");
      return;
    }
    setUser(session);
    setChecked(true);
  }, [isAuthRoute, pathname, router]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  if (isAuthRoute) return <>{children}</>;

  if (!checked || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f2f1ee] text-[#101014]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-12 w-12">
            <span className="absolute inset-0 rounded-full border border-[#101014]/15" />
            <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-[#2d81ff]" />
          </div>
          <p className="hud-label text-[#101014]/45">Checking session...</p>
        </div>
      </div>
    );
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const current = NAV_ITEMS.find((item) => isActive(item.href));
  const initials = user.name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    clearAdminSession();
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#f2f1ee] text-[#101014]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#101014]/40 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#101014]/15 bg-[#faf9f7] transition-transform duration-200 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-3 border-b border-[#101014]/15 px-5">
          <Link href="/admin/dashboard" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center bg-[#2d81ff] font-mono text-xs font-bold text-white">
              Py
            </span>
            <span className="leading-tight">
              <span className="display-title block text-sm">Admin Panel</span>
              <span className="hud-label block text-[10px] text-[#101014]/40">Training Ranchi</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="flex h-8 w-8 items-center justify-center border border-[#101014]/15 text-[#101014]/55 md:hidden"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <p className="hud-label px-2 text-[#101014]/35">Workspace</p>
          <nav className="mt-3 flex flex-col gap-1" aria-label="Admin navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center gap-3 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                    active
                      ? "bg-[#101014] text-[#f2f1ee]"
                      : "text-[#101014]/60 hover:bg-[#e9e8e4] hover:text-[#101014]"
                  }`}
                >
                  <span className={active ? "text-[#2d81ff]" : "text-[#101014]/40 group-hover:text-[#101014]"}>
                    <NavIcon name={item.icon} />
                  </span>
                  {item.label}
                  {active && <span className="absolute right-3 h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 border-t border-[#101014]/15 pt-5">
            <p className="hud-label px-2 text-[#101014]/35">Shortcuts</p>
            <div className="mt-3 flex flex-col gap-1">
              <Link
                href="/"
                className="flex items-center gap-3 px-3 py-2 text-sm text-[#101014]/60 transition-colors hover:bg-[#e9e8e4] hover:text-[#101014]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
                View website
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#101014]/15 p-4">
          <div className="flex items-center gap-3 border border-[#101014]/15 bg-[#f2f1ee] p-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#101014] font-mono text-[10px] font-bold text-[#f2f1ee]">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold leading-tight">{user.name}</p>
              <p className="truncate text-[11px] text-[#101014]/45">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 flex h-10 w-full items-center justify-center gap-2 border border-[#101014]/20 bg-[#faf9f7] font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#101014]/65 transition-colors hover:border-[#101014] hover:bg-[#101014] hover:text-[#f2f1ee]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
            Log out
          </button>
        </div>
      </aside>

      {/* Content area */}
      <div className="md:ml-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#101014]/15 bg-[#f2f1ee]/85 px-4 backdrop-blur-md sm:px-6 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#101014]/15 bg-[#faf9f7] text-[#101014]/65 md:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </svg>
            </button>
            <div className="min-w-0">
              <p className="hud-label text-[#101014]/40">Admin /</p>
              <p className="display-title truncate text-lg leading-tight text-black">
                {current?.label ?? "Dashboard"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hud-label hidden items-center gap-1.5 border border-[#101014]/15 bg-[#faf9f7] px-2.5 py-1.5 text-[#101014]/45 lg:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
              Online
            </span>
            <Link
              href="/"
              className="hud-label inline-flex items-center gap-1.5 border border-[#101014]/20 bg-[#faf9f7] px-2.5 py-1.5 text-[#101014]/60 transition-colors hover:border-[#101014] hover:text-[#101014]"
            >
              Website
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </Link>
            <span className="flex h-9 w-9 items-center justify-center bg-[#101014] font-mono text-[10px] font-bold text-[#f2f1ee]">
              {initials}
            </span>
          </div>
        </header>

        <div className="p-4 sm:p-6 md:p-8 lg:p-10">{children}</div>
      </div>
    </div>
  );
}
