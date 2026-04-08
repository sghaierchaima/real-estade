import { Bell, ChevronDown, Search } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E9EDF3] bg-white/95 px-6 backdrop-blur-sm lg:px-8">
      <div className="relative w-full max-w-[520px]">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="h-14 w-full rounded-2xl border border-[#E5EAF1] bg-[#FBFCFE] pl-12 pr-4 text-[16px] font-normal text-gray-900 outline-none transition focus:border-[#1B365D]/30 focus:bg-white focus:ring-4 focus:ring-[#1B365D]/8"
        />
      </div>

      <div className="ml-6 flex items-center gap-5">
        <div className="relative">
          <button className="rounded-full p-2 text-[#1B365D] transition hover:bg-gray-100">
            <Bell className="h-5 w-5" />
          </button>
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
        </div>

        <div className="h-10 w-px bg-[#E9EDF3]" />

        <button className="flex items-center gap-3 rounded-2xl px-1 py-1 transition hover:bg-gray-50">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(to_bottom_right,#1B365D,#C9A227)] text-[18px] font-semibold text-white shadow-sm">
            C
          </div>

          <div className="hidden text-left md:block">
            <p className="text-[16px] font-semibold leading-5 text-[#0F2340]">
              chaima.sghaier
            </p>
            <p className="mt-1 text-[14px] text-gray-500">Free Tier</p>
          </div>

          <ChevronDown className="h-4 w-4 text-gray-500" />
        </button>
      </div>
    </header>
  );
}