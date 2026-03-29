import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b border-[#dde3ea] bg-white">
      <div className="mx-auto flex h-[86px] max-w-[1720px] items-center justify-between px-[56px]">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.jpeg"
            alt="Trusted Buildr Logo"
            width={58}
            height={58}
            className="h-[58px] w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-[44px] lg:flex">
          <Link
            href="/get-started"
            className="text-[17px] font-medium text-[#68768a] transition hover:text-[#10284d]"
          >
            Properties
          </Link>

          <Link
            href="/market"
            className="text-[17px] font-medium text-[#68768a] transition hover:text-[#10284d]"
          >
            Market
          </Link>

          <Link
            href="/tools"
            className="flex items-center gap-[4px] text-[17px] font-semibold text-[#10284d]"
          >
            Tools
            <ChevronDown size={16} strokeWidth={2.3} />
          </Link>

          <Link
            href="/find-professionals"
            className="flex items-center gap-[4px] text-[17px] font-medium text-[#68768a] transition hover:text-[#10284d]"
          >
            Professionals
            <ChevronDown size={16} strokeWidth={2.3} />
          </Link>

          <Link
            href="/about"
            className="text-[17px] font-medium text-[#68768a] transition hover:text-[#10284d]"
          >
            Learn
          </Link>
        </nav>

        <div className="hidden items-center gap-[28px] lg:flex">
          <Link
            href="/signin"
            className="text-[17px] font-medium text-[#10284d] transition hover:opacity-80"
          >
            Sign In
          </Link>

         <Link
  href="/get-started"
  className="rounded-[16px] bg-[#183764] px-[24px] py-[14px] text-[17px] font-semibold text-white !text-white transition hover:bg-[#10284d]"
>
  Get Started Free
</Link>
        </div>
      </div>
    </header>
  );
}