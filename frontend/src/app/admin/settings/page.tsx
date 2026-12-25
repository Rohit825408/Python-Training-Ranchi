"use client";

import { useEffect, useState } from "react";

interface SiteSettings {
  siteName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  enquiryEmail: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "Python Training Ranchi",
  tagline: "Learn Python. Build your career in Ranchi.",
  email: "hello@pythontrainingranchi.com",
  phone: "+91 98765 43210",
  address: "Ranchi, Jharkhand, India",
  enquiryEmail: "admissions@pythontrainingranchi.com",
};

const STORAGE_KEY = "ptr_admin_settings";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setSettings({ ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<SiteSettings>) });
    } catch {
      // ignore malformed settings
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const update = (key: keyof SiteSettings) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings((current) => ({ ...current, [key]: e.target.value }));
  };

  return (
    <div className="mx-auto max-w-[1100px]">
      <div className="flex flex-col gap-4 border-b border-[#101014]/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="hud-label text-[#101014]/40">Configuration</p>
          <h1 className="display-title mt-2 text-3xl leading-[1.02] text-black sm:text-4xl">
            Site <span className="text-[#2d81ff]">settings.</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#101014]/55">
            Manage the basic information shown across the public website.
          </p>
        </div>
        <span className="hud-label flex items-center gap-1.5 self-start border border-[#101014]/15 bg-[#faf9f7] px-3 py-2 text-[#101014]/45">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2d81ff]" />
          Local draft
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="border border-[#101014]/15 bg-[#faf9f7]">
          <div className="border-b border-[#101014]/15 px-5 py-3">
            <p className="hud-label text-[#101014]/55">General information</p>
          </div>
          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="hud-label text-[#101014]/50">Site name</span>
              <input
                type="text"
                value={settings.siteName}
                onChange={update("siteName")}
                className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm outline-none transition-colors focus:border-[#101014]"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="hud-label text-[#101014]/50">Tagline</span>
              <input
                type="text"
                value={settings.tagline}
                onChange={update("tagline")}
                className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm outline-none transition-colors focus:border-[#101014]"
              />
            </label>
            <label className="block">
              <span className="hud-label text-[#101014]/50">Public email</span>
              <input
                type="email"
                value={settings.email}
                onChange={update("email")}
                className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm outline-none transition-colors focus:border-[#101014]"
              />
            </label>
            <label className="block">
              <span className="hud-label text-[#101014]/50">Phone</span>
              <input
                type="text"
                value={settings.phone}
                onChange={update("phone")}
                className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm outline-none transition-colors focus:border-[#101014]"
              />
            </label>
            <label className="block">
              <span className="hud-label text-[#101014]/50">Enquiry email</span>
              <input
                type="email"
                value={settings.enquiryEmail}
                onChange={update("enquiryEmail")}
                className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm outline-none transition-colors focus:border-[#101014]"
              />
            </label>
            <label className="block">
              <span className="hud-label text-[#101014]/50">Address</span>
              <input
                type="text"
                value={settings.address}
                onChange={update("address")}
                className="mt-2 h-12 w-full border border-[#101014]/20 bg-[#f2f1ee] px-3 text-sm outline-none transition-colors focus:border-[#101014]"
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#101014]/15 px-5 py-4">
            <p className="text-xs text-[#101014]/40">
              {saved ? "Settings saved successfully." : "Changes are stored in this browser for the demo."}
            </p>
            <button
              type="submit"
              className="inline-flex h-11 items-center justify-center gap-2 bg-[#101014] px-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#f2f1ee] transition-opacity hover:opacity-80"
            >
              Save Changes
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5L20 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="border border-[#101014]/15 bg-[#faf9f7] p-5">
            <p className="hud-label text-[#101014]/55">Live preview</p>
            <div className="mt-4 border border-[#101014]/15 bg-[#f2f1ee] p-4">
              <span className="flex h-8 w-8 items-center justify-center bg-[#2d81ff] font-mono text-xs font-bold text-white">
                Py
              </span>
              <p className="display-title mt-3 text-lg leading-tight text-black">{settings.siteName || "Site name"}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#101014]/50">{settings.tagline}</p>
              <div className="mt-4 space-y-1 border-t border-[#101014]/15 pt-3 text-xs text-[#101014]/55">
                <p>{settings.email}</p>
                <p>{settings.phone}</p>
                <p>{settings.address}</p>
              </div>
            </div>
          </div>

          <div className="border border-[#101014]/15 bg-[#101014] p-5 text-[#f2f1ee]">
            <p className="hud-label text-[#f2f1ee]/40">Need help?</p>
            <p className="mt-2 text-sm leading-relaxed text-[#f2f1ee]/60">
              Contact information updates will appear in the footer and contact page once connected
              to the backend API.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
