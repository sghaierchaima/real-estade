"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const toolsLinks = [
  { title: "Mortgage Calculator", href: "/tools/mortgage-calculator", desc: "Estimate monthly payments" },
  { title: "Affordability Calculator", href: "/tools/affordability-calculator", desc: "Know your buying power" },
  { title: "Neighborhood Finder", href: "/tools/neighborhood-finder", desc: "Explore Lisbon neighborhoods" },
  { title: "Price Checker", href: "/tools/price-checker", desc: "Compare property prices" },
  { title: "True Cost Calculator", href: "/tools/true-cost-calculator", desc: "Calculate real ownership cost" },
  { title: "Property Valuation", href: "/tools/property-valuation", desc: "Estimate property value" },
];

const professionalsLinks = [
  { title: "Mortgage Brokers", href: "/find-professionals/mortgage-brokers", desc: "Find trusted financing experts" },
  { title: "Real Estate Agents", href: "/find-professionals/real-estate-agents", desc: "Connect with local agents" },
  { title: "Property Lawyers", href: "/find-professionals/lawyers", desc: "Get legal property support" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [toolsOpen, setToolsOpen] = useState(false);
  const [professionalsOpen, setProfessionalsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  const closeAllMenus = () => {
    setToolsOpen(false);
    setProfessionalsOpen(false);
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
              onClick={closeAllMenus}
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/properties")
                  ? "text-[#1B365D]"
                  : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Properties
            </Link>

            <Link
              href="/market"
              onClick={closeAllMenus}
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/market")
                  ? "text-[#1B365D]"
                  : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Market
            </Link>

            {/* Tools Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setToolsOpen((prev) => !prev);
                  setProfessionalsOpen(false);
                }}
                className={`flex items-center text-base font-medium transition-colors ${
                  isActive("/tools")
                    ? "text-[#1B365D]"
                    : "text-[#6C757D] hover:text-[#1B365D]"
                }`}
              >
                <Link
              href="/tools" onClick={closeAllMenus}
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/market")
                  ? "text-[#1B365D]"
                  : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Tools
            </Link>
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform ${
                    toolsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {toolsOpen && (
                <div className="absolute left-0 top-full z-50 pt-3">
                  <div className="w-72 overflow-hidden rounded-xl border border-[rgba(27,54,93,0.10)] bg-white shadow-[0_12px_30px_rgba(15,35,64,0.12)]">
                    {toolsLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setToolsOpen(false)}
                        className="block px-4 py-3 transition hover:bg-[#F8FAFC]"
                      >
                        <p className="text-sm font-semibold text-[#0F2340]">{item.title}</p>
                        <p className="mt-1 text-xs text-[#6C757D]">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Professionals Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfessionalsOpen((prev) => !prev);
                  setToolsOpen(false);
                }}
                className={`flex items-center text-base font-medium transition-colors ${
                  isActive("/find-professionals")
                    ? "text-[#1B365D]"
                    : "text-[#6C757D] hover:text-[#1B365D]"
                }`}
              >
                <Link
              href="/find-professionals" onClick={closeAllMenus}
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/market")
                  ? "text-[#1B365D]"
                  : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Professionals
            </Link>
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform ${
                    professionalsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {professionalsOpen && (
                <div className="absolute left-0 top-full z-50 pt-3">
                  <div className="w-72 overflow-hidden rounded-xl border border-[rgba(27,54,93,0.10)] bg-white shadow-[0_12px_30px_rgba(15,35,64,0.12)]">
                    {professionalsLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setProfessionalsOpen(false)}
                        className="block px-4 py-3 transition hover:bg-[#F8FAFC]"
                      >
                        <p className="text-sm font-semibold text-[#0F2340]">{item.title}</p>
                        <p className="mt-1 text-xs text-[#6C757D]">{item.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/learn"
              onClick={closeAllMenus}
              className={`flex items-center text-base font-medium transition-colors ${
                isActive("/learn")
                  ? "text-[#1B365D]"
                  : "text-[#6C757D] hover:text-[#1B365D]"
              }`}
            >
              Learn
            </Link>

            <Link
              href="/dashboard"
              onClick={closeAllMenus}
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

            {/* Mobile Tools */}
            <div>
              <button
                type="button"
                onClick={() => {
                  setToolsOpen((prev) => !prev);
                  setProfessionalsOpen(false);
                }}
                className="flex items-center text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              >
                Tools
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform ${
                    toolsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {toolsOpen && (
                <div className="mt-3 overflow-hidden rounded-xl border border-[rgba(27,54,93,0.10)] bg-white">
                  {toolsLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-3 transition hover:bg-[#F8FAFC]"
                      onClick={() => {
                        setToolsOpen(false);
                        setMobileOpen(false);
                      }}
                    >
                      <p className="text-sm font-semibold text-[#0F2340]">{item.title}</p>
                      <p className="mt-1 text-xs text-[#6C757D]">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Professionals */}
            <div>
              <button
                type="button"
                onClick={() => {
                  setProfessionalsOpen((prev) => !prev);
                  setToolsOpen(false);
                }}
                className="flex items-center text-lg font-medium text-[#0F2340] transition hover:text-[#1B365D]"
              >
                Professionals
                <ChevronDown
                  className={`ml-1 h-4 w-4 transition-transform ${
                    professionalsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {professionalsOpen && (
                <div className="mt-3 overflow-hidden rounded-xl border border-[rgba(27,54,93,0.10)] bg-white">
                  {professionalsLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-3 transition hover:bg-[#F8FAFC]"
                      onClick={() => {
                        setProfessionalsOpen(false);
                        setMobileOpen(false);
                      }}
                    >
                      <p className="text-sm font-semibold text-[#0F2340]">{item.title}</p>
                      <p className="mt-1 text-xs text-[#6C757D]">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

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