"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/protected") ||
    pathname === "/website"
  ) {
    return null;
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-base font-extrabold tracking-tight text-primary transition-opacity hover:opacity-80 sm:text-lg"
        >
          Python Training Ranchi
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-2 text-sm transition-all duration-200",
                  active
                    ? "bg-primary/10 font-bold text-primary shadow-sm"
                    : "font-medium text-gray-600 hover:bg-primary/5 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 md:block">
          <Button asChild className="rounded-full px-5 font-semibold shadow-sm">
            <Link href="/admin/dashboard">Dashboard</Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-xl text-gray-700 transition-colors hover:bg-primary/5 hover:text-primary md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-border/70 bg-background px-4 py-3 shadow-sm md:hidden" aria-label="Mobile navigation">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block cursor-pointer rounded-lg px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-primary/10 font-bold text-primary"
                    : "font-medium text-gray-600 hover:bg-primary/5 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Button asChild className="mt-2 w-full rounded-full font-semibold">
            <Link href="/admin/dashboard" onClick={() => setIsMenuOpen(false)}>
              Dashboard
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
};
