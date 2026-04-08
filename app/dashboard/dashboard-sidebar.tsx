"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  UserPlus,
  GitBranch,
  BarChart3,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
import { supabase } from "@/app/lib/supabase";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/dashboard/users", icon: Users },
  {
    label: "Professionals",
    href: "/dashboard/professionals",
    icon: BriefcaseBusiness,
  },
  { label: "Leads", href: "/dashboard/leads", icon: UserPlus },
  { label: "Matching", href: "/dashboard/matching", icon: GitBranch },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Content", href: "/dashboard/content", icon: FileText },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

type Profile = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: string | null;
};

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        console.error("Error getting user:", userError.message);
        return;
      }

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("id, full_name, email, role")
        .eq("id", user.id)
        .single();

      if (error) {
        console.error("Error loading profile:", error.message);
        return;
      }

      setProfile(data);
    };

    loadProfile();
  }, [router]);

  const displayName = useMemo(() => {
    if (profile?.full_name && profile.full_name.trim()) {
      return profile.full_name;
    }

    if (profile?.email) {
      return profile.email.split("@")[0];
    }

    return "User";
  }, [profile]);

  const displayRole = useMemo(() => {
    if (profile?.role && profile.role.trim()) {
      return profile.role.charAt(0).toUpperCase() + profile.role.slice(1);
    }

    return "Buyer";
  }, [profile]);

  const avatarLetter = useMemo(() => {
    if (profile?.full_name && profile.full_name.trim()) {
      return profile.full_name.charAt(0).toUpperCase();
    }

    if (profile?.email && profile.email.trim()) {
      return profile.email.charAt(0).toUpperCase();
    }

    return "U";
  }, [profile]);

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error signing out:", error.message);
      return;
    }

    router.push("/login");
  };

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[268px] border-r border-[#E6EAF0] bg-white lg:flex lg:flex-col">
      <div className="flex h-[78px] items-center border-b border-[#E6EAF0] px-6">
        <img
          src="/images/logo.png"
          alt="Logo"
          className="h-4 w-auto object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between px-3 py-5">
        <nav className="space-y-[6px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-[46px] items-center gap-3 rounded-[16px] px-4 transition-all duration-150 ${
                  active
                    ? "bg-[#1E3C6C] text-white shadow-[0_8px_18px_rgba(30,60,108,0.14)]"
                    : "text-[#173A67] hover:bg-[#F7F9FC]"
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                <span className="text-[14px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E6EAF0] px-2 pt-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B6D8A_0%,#C9A227_100%)] text-[18px] font-semibold text-white">
              {avatarLetter}
            </div>

            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-5 text-[#0F2340]">
                {displayName}
              </p>
              <p className="text-[12px] text-[#667085]">{displayRole}</p>
            </div>
          </div>

          <button
            onClick={handleSignOut}
            className="flex h-[40px] w-full items-center gap-3 rounded-[14px] px-2 text-[14px] font-medium text-[#173A67] transition hover:bg-[#F7F9FC]"
          >
            <LogOut className="h-[18px] w-[18px]" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}