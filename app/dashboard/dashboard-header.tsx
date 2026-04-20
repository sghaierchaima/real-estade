"use client";

import { Bell, ChevronDown, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { getCurrentUserProfile, UserProfile } from "@/app/lib/auth";

export default function DashboardHeader() {
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      const data = await getCurrentUserProfile();
      setProfile(data);
    };

    loadProfile();
  }, []);

  const userInitial =
    profile?.full_name?.trim()?.charAt(0)?.toUpperCase() ||
    profile?.email?.trim()?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <header className="flex h-[80px] shrink-0 items-center justify-between border-b border-[#E9EDF3] bg-white px-6 lg:px-8">
      <div className="relative w-full max-w-[560px]">
        <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
        <input
          type="text"
          placeholder="Search anything..."
          className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-white pl-14 pr-4 text-[17px] text-[#0F2340] outline-none placeholder:text-[#98A2B3] focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
        />
      </div>

      <div className="ml-6 flex items-center gap-5">
        <div className="relative">
          <button className="rounded-full p-2 text-[#1B365D] transition hover:bg-[#F6F8FB]">
            <Bell className="h-6 w-6" />
          </button>
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
        </div>

        <div className="h-10 w-px bg-[#E9EDF3]" />

        <button className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(to_bottom_right,#1B365D,#C9A227)] text-[18px] font-semibold text-white">
            {userInitial}
          </div>

          <div className="hidden text-left md:block">
            <p className="max-w-[160px] truncate text-[16px] font-semibold text-[#0F2340]">
              {profile?.full_name || "User"}
            </p>
            <p className="text-sm capitalize text-[#667085]">
              {profile?.role || "Loading..."}
            </p>
          </div>

          <ChevronDown className="h-5 w-5 text-[#667085]" />
        </button>
      </div>
    </header>
  );
}