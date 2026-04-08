"use client";

import { useEffect, useMemo, useState } from "react";
import { Bell, ChevronDown, Search } from "lucide-react";
import { supabase } from "@/app/lib/supabase";

type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: string | null;
  avatar_url?: string | null;
};

export default function DashboardTopbar() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, email, role, avatar_url")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Error loading profile:", error.message);
        return;
      }

      setProfile(data);
    };

    loadProfile();
  }, []);

  const initial = useMemo(() => {
    if (profile?.full_name && profile.full_name.trim().length > 0) {
      return profile.full_name.trim().charAt(0).toUpperCase();
    }

    if (profile?.email && profile.email.trim().length > 0) {
      return profile.email.trim().charAt(0).toUpperCase();
    }

    return "U";
  }, [profile]);

  const displayName = useMemo(() => {
    if (profile?.full_name && profile.full_name.trim().length > 0) {
      return profile.full_name;
    }

    if (profile?.email) {
      return profile.email.split("@")[0];
    }

    return "User";
  }, [profile]);

  const displayRole = useMemo(() => {
    if (!profile?.role) return "Buyer";
    return profile.role.charAt(0).toUpperCase() + profile.role.slice(1);
  }, [profile]);

  return (
    <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-[#E6EAF0] bg-white px-8">
      <div className="relative w-full max-w-[555px]">
        <Search className="absolute left-5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#98A2B3]" />
        <input
          type="text"
          placeholder="Search anything..."
          className="h-[46px] w-full rounded-[16px] border border-[#D0D5DD] bg-white pl-14 pr-4 text-[15px] text-[#0F2340] outline-none placeholder:text-[#98A2B3]"
        />
      </div>

      <div className="ml-6 flex items-center gap-6">
        <div className="relative">
          <Bell className="h-[21px] w-[21px] text-[#1D3557]" />
          <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-red-500" />
        </div>

        <div className="h-10 w-px bg-[#E6EAF0]" />

        <div className="flex items-center gap-4">
          <div className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B6D8A_0%,#C9A227_100%)] text-[18px] font-semibold text-white">
            {initial}
          </div>

          <div>
            <p className="text-[14px] font-semibold text-[#0F2340]">
              {displayName}
            </p>
            <p className="text-[12px] text-[#667085]">{displayRole}</p>
          </div>

          <ChevronDown className="h-[17px] w-[17px] text-[#98A2B3]" />
        </div>
      </div>
    </header>
  );
}