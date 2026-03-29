import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b2750] text-white">
      <div className="mx-auto max-w-[1680px] px-[56px] py-[80px]">
        <div className="grid grid-cols-1 gap-[64px] lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-[26px]">
              <Image
                src="/logo.jpeg"
                alt="Trusted Buildr Logo"
                width={70}
                height={70}
                className="h-[70px] w-auto object-contain"
              />
            </div>

            <p className="max-w-[360px] text-[16px] leading-[1.6] text-white/90">
              The trusted platform for foreign buyers purchasing property in Portugal. We
              provide tools, education, and professional matching to make your journey
              safe and successful.
            </p>

            <div className="mt-[28px] flex gap-[16px]">
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-white/10">
                <Mail size={20} />
              </div>
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-white/10">
                <Phone size={20} />
              </div>
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-white/10">
                <MapPin size={20} />
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-[22px] text-[20px] font-semibold">Tools</h3>
            <div className="space-y-[14px] text-[16px] text-white/90">
              <Link href="/tools/mortgage-calculator" className="block hover:text-white">
                Mortgage Calculator
              </Link>
              <Link href="/tools/affordability-calculator" className="block hover:text-white">
                Affordability Calculator
              </Link>
              <Link href="/tools/neighborhood-finder" className="block hover:text-white">
                Neighborhood Finder
              </Link>
              <Link href="/tools/price-checker" className="block hover:text-white">
                Price Checker
              </Link>
              <Link href="/tools/true-cost-calculator" className="block hover:text-white">
                True Cost Calculator
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-[22px] text-[20px] font-semibold">Find Professionals</h3>
            <div className="space-y-[14px] text-[16px] text-white/90">
              <Link href="/find-professionals" className="block hover:text-white">
                Mortgage Brokers
              </Link>
              <Link href="/find-professionals" className="block hover:text-white">
                Real Estate Agents
              </Link>
              <Link href="/find-professionals" className="block hover:text-white">
                Lawyers
              </Link>
              <Link href="/find-professionals" className="block hover:text-white">
                Become a Partner
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-[22px] text-[20px] font-semibold">Company</h3>
            <div className="space-y-[14px] text-[16px] text-white/90">
              <Link href="/about" className="block hover:text-white">
                Success Stories
              </Link>
              <Link href="/contact" className="block hover:text-white">
                FAQ
              </Link>
              <Link href="/privacy" className="block hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block hover:text-white">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-[56px] border-t border-white/10 pt-[24px]">
          <div className="flex flex-col gap-3 text-[15px] text-white/65 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Real Estate Lisbon. All rights reserved.</p>
            <p>Made with care for property buyers worldwide PT</p>
          </div>
        </div>
      </div>
    </footer>
  );
}