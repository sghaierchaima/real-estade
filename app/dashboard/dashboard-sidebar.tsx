"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ElementType } from "react";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  UserPlus,
  GitBranch,
  BarChart3,
  FileText,
  Building2,
  Settings,
  LogOut,
} from "lucide-react";
import { getCurrentUserProfile, type UserProfile } from "@/app/lib/auth";
import { supabase } from "@/app/lib/supabase";

type NavItem = {
  label: string;
  href: string;
  icon: ElementType;
};

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      const data = await getCurrentUserProfile();
      setProfile(data);
    };

    loadProfile();
  }, []);

  const navItems = useMemo<NavItem[]>(() => {
    const items: NavItem[] = [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Leads", href: "/dashboard/leads", icon: UserPlus },
      { label: "Matching", href: "/dashboard/matching", icon: GitBranch },
      { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
      { label: "Content", href: "/dashboard/content", icon: FileText },
    ];

    if (profile?.role === "professional" || profile?.role === "admin") {
      items.splice(1, 0, {
        label: "Properties",
        href: "/dashboard/properties",
        icon: Building2,
      });
    }

    if (profile?.role === "admin") {
      items.splice(2, 0, {
        label: "Users",
        href: "/dashboard/users",
        icon: Users,
      });

      items.splice(3, 0, {
        label: "Professionals",
        href: "/dashboard/professionals",
        icon: BriefcaseBusiness,
      });
    }

    items.push({
      label: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    });

    return items;
  }, [profile]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const userInitial =
    profile?.full_name?.trim()?.charAt(0)?.toUpperCase() ||
    profile?.email?.trim()?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <aside className="hidden h-screen w-[295px] border-r border-[#E9EDF3] bg-white lg:flex lg:flex-col">
      <div className="flex h-[76px] shrink-0 items-center border-b border-[#E9EDF3] px-7">
        <img
          src="/logo.jpeg"
          alt="Logo"
          className="h-4 w-auto object-contain"
        />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        <nav className="space-y-2">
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
      </div>

      <div className="border-t border-[#E9EDF3] bg-white p-4">
        <div className="mb-4 flex items-center gap-3 rounded-2xl p-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(to_bottom_right,#1B365D,#C9A227)] text-[18px] font-semibold text-white shadow-sm">
            {userInitial}
          </div>

          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold text-[#0F2340]">
              {profile?.full_name || "User"}
            </p>
            <p className="truncate text-[13px] text-gray-500">
              {profile?.role || "Loading..."}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[16px] font-medium text-[#1B365D] transition hover:bg-[#F6F8FB]"
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}