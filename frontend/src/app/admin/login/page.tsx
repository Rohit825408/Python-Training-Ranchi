"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminAuthShell } from "@/components/admin/auth-shell";
import { DEFAULT_ADMIN, getAdminSession, loginAdmin } from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (getAdminSession()) {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 500));
    const result = loginAdmin(email, password);

    if (!result.ok) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
  };

  return (
    <AdminAuthShell
      eyebrow="Admin access"
      title={
        <>
          Welcome <span className="text-[#2d81ff]">back.</span>
        </>
      }
      description="Sign in to manage courses, articles, enquiries and contact submissions."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="border border-red-500/30 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <label className="block">
          <span className="hud-label text-[#101014]/50">Email address</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="admin@pythontrainingranchi.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
          />
        </label>

        <label className="block">
          <span className="hud-label text-[#101014]/50">Password</span>
          <div className="relative mt-2">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              className="h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 pr-16 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="hud-label absolute right-3 top-1/2 -translate-y-1/2 text-[#101014]/45 transition-colors hover:text-[#101014]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-sm text-[#101014]/60">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#101014]"
              defaultChecked
            />
            Remember me
          </label>
          <span className="hud-label text-[#101014]/35">Session based</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
          {!loading && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          )}
        </button>
      </form>

      <div className="mt-6 border border-[#101014]/15 bg-[#f2f1ee] p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="hud-label text-[#101014]/45">Demo credentials</p>
          <button
            type="button"
            onClick={() => {
              setEmail(DEFAULT_ADMIN.email);
              setPassword(DEFAULT_ADMIN.password);
              setError(null);
            }}
            className="hud-label text-[#2d81ff] transition-opacity hover:opacity-75"
          >
            Auto-fill
          </button>
        </div>
        <p className="mt-2 font-mono text-xs text-[#101014]/60">
          {DEFAULT_ADMIN.email} / {DEFAULT_ADMIN.password}
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-[#101014]/55">
        New admin?{" "}
        <Link
          href="/admin/register"
          className="font-semibold text-[#101014] underline decoration-[#101014]/25 underline-offset-4 transition-colors hover:decoration-[#101014]"
        >
          Create an account
        </Link>
      </p>
    </AdminAuthShell>
  );
}
