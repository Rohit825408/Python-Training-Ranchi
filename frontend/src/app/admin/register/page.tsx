"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminAuthShell } from "@/components/admin/auth-shell";
import { getAdminSession, registerAdmin } from "@/lib/auth";

export default function AdminRegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    const result = registerAdmin({ name, email, password });

    if (!result.ok) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
  };

  const passwordScore = [
    password.length >= 6,
    /[A-Z]/.test(password) || /\d/.test(password),
    password.length >= 10,
  ].filter(Boolean).length;

  return (
    <AdminAuthShell
      eyebrow="Admin onboarding"
      title={
        <>
          Create your <span className="text-[#2d81ff]">account.</span>
        </>
      }
      description="Set up an administrator account to manage the website content, courses and enquiries."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="border border-red-500/30 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <label className="block">
          <span className="hud-label text-[#101014]/50">Full name *</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={loading}
            className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
          />
        </label>

        <label className="block">
          <span className="hud-label text-[#101014]/50">Email address *</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@pythontrainingranchi.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
          />
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="hud-label text-[#101014]/50">Password *</span>
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="new-password"
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                disabled={loading}
                className="h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 pr-14 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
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

          <label className="block">
            <span className="hud-label text-[#101014]/50">Confirm password *</span>
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Repeat password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              disabled={loading}
              className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm text-[#101014] outline-none transition-colors placeholder:text-[#101014]/30 focus:border-[#101014] disabled:opacity-60"
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-1 gap-1">
            {[0, 1, 2].map((bar) => (
              <span
                key={bar}
                className={`h-1 flex-1 ${
                  passwordScore > bar
                    ? passwordScore === 1
                      ? "bg-red-400"
                      : passwordScore === 2
                        ? "bg-amber-400"
                        : "bg-[#2d81ff]"
                    : "bg-[#101014]/10"
                }`}
              />
            ))}
          </div>
          <span className="hud-label text-[#101014]/35">
            {passwordScore <= 1 ? "Weak" : passwordScore === 2 ? "Good" : "Strong"}
          </span>
        </div>

        <label className="flex items-start gap-2.5 pt-1 text-sm text-[#101014]/60">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#101014]" />
          <span>
            I agree to keep admin credentials private and use this dashboard responsibly.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#101014] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create Admin Account"}
          {!loading && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[#101014]/55">
        Already have an account?{" "}
        <Link
          href="/admin/login"
          className="font-semibold text-[#101014] underline decoration-[#101014]/25 underline-offset-4 transition-colors hover:decoration-[#101014]"
        >
          Sign in
        </Link>
      </p>
    </AdminAuthShell>
  );
}
