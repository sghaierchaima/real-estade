"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[rgba(27,54,93,0.10)] bg-white transition-shadow ${
        scrolled ? "shadow-[0_4px_6px_-1px_rgba(0,0,0,0.10)]" : ""
      }`}
    >
      <div className="container-page">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center transition-opacity hover:opacity-80">
            <img
              src="/images/pfelogo.png"
              alt="TrustedBuildr"
              className="h-20 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/properties"
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/properties") ? "text-[#1B365D]" : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Properties
            </Link>

            <Link
              href="/market-insights"
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/market-insights")
                  ? "text-[#1B365D]"
                  : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Market
            </Link>

            <Link
              href="/tools"
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/tools") ? "text-[#1B365D]" : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Tools
              <ChevronDown className="ml-1 h-4 w-4" />
            </Link>

            <Link
              href="/professionals"
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/professionals")
                  ? "text-[#1B365D]"
                  : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Professionals
              <ChevronDown className="ml-1 h-4 w-4" />
            </Link>

            <Link
              href="/learn"
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/learn") ? "text-[#1B365D]" : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Learn
            </Link>
            <Link
  href="/dashboard"
  className="text-lg font-medium text-[#1B365D] hover:text-[#0F2340]"
>
  Dashboard
</Link>
          </nav>

          {/* Desktop buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-base font-medium text-[#1B365D] transition hover:bg-[rgba(27,54,93,0.10)]"
            >
              Sign In
            </Link>

            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg bg-[#1B365D] px-6 py-2 text-base font-medium text-white transition hover:bg-[#0F2340]"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 transition hover:bg-[#F3F4F6] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[rgba(27,54,93,0.10)] bg-white lg:hidden">
          <div className="flex flex-col gap-4 px-4 py-6">
            <Link
              href="/properties"
              className="text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              onClick={() => setMobileOpen(false)}
            >
              Properties
            </Link>

            <Link
              href="/market-insights"
              className="text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              onClick={() => setMobileOpen(false)}
            >
              Market
            </Link>

            <Link
              href="/tools"
              className="text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              onClick={() => setMobileOpen(false)}
            >
              Tools
            </Link>

            <Link
              href="/professionals"
              className="text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              onClick={() => setMobileOpen(false)}
            >
              Professionals
            </Link>

            <Link
              href="/content"
              className="text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              onClick={() => setMobileOpen(false)}
            >
              Learn
            </Link>

            <Link
              href="/faq"
              className="text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              onClick={() => setMobileOpen(false)}
            >
              FAQ
            </Link>

            <div className="flex flex-col gap-3 border-t border-[rgba(27,54,93,0.10)] pt-4">
              <Link
                href="/login"
                className="w-full rounded-lg border border-[rgba(27,54,93,0.10)] px-4 py-3 text-center font-medium text-[#1B365D] transition hover:bg-[rgba(27,54,93,0.05)]"
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </Link>

              <Link
                href="/register"
                className="w-full rounded-lg bg-[#1B365D] px-4 py-3 text-center font-medium text-white transition hover:bg-[#0F2340]"
                onClick={() => setMobileOpen(false)}
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}