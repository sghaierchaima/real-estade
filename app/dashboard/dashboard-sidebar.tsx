"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/dashboard/users", icon: Users },
  { label: "Professionals", href: "/dashboard/professionals", icon: BriefcaseBusiness },
  { label: "Leads", href: "/dashboard/leads", icon: UserPlus },
  { label: "Matching", href: "/dashboard/matching", icon: GitBranch },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "Content", href: "/dashboard/content", icon: FileText },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-[295px] border-r border-[#E9EDF3] bg-white lg:flex lg:flex-col">
      <div className="flex h-[76px] items-center border-b border-[#E9EDF3] px-7">
        <img
          src="/images/logo.png"
          alt="Logo"
          className="h-10 w-auto object-contain"
        />
      </div>

      <div className="flex-1 px-4 py-5">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[16px] font-medium transition ${
                  active
                    ? "bg-[#1B365D] text-white shadow-[0_8px_20px_rgba(27,54,93,0.18)]"
                    : "text-[#1B365D] hover:bg-[#F6F8FB]"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#E9EDF3] p-4">
        <div className="mb-4 flex items-center gap-3 rounded-2xl bg-white p-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(to_bottom_right,#1B365D,#C9A227)] text-[18px] font-semibold text-white shadow-sm">
            C
          </div>
          <div>
            <p className="text-[15px] font-semibold text-[#0F2340]">
              chaima.sghaier
            </p>
            <p className="text-[13px] text-gray-500">Free Tier</p>
          </div>
        </div>

        <button className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[16px] font-medium text-[#1B365D] transition hover:bg-[#F6F8FB]">
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}