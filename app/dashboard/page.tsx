"use client";

import { useEffect, useState } from "react";
import { Activity, GitBranch, Target, Users } from "lucide-react";
import StatCard from "../dashboard/stat-card";
import UserGrowthChart from "../dashboard/user-growth-chart";
import NeedsAttention from "../dashboard/needs-attention";
import ConversionFunnel from "../dashboard/conversion-funnel";
import RecentActivity from "../dashboard/recent-activity";
import LatestLeads from "../dashboard/latest-leads";
import { supabase } from "@/app/lib/supabase";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    users: 0,
    buyers: 0,
    matches: 0,
    conversion: "0%",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // total users
        const { count: users } = await supabase
          .from("profiles")
          .select("*", { count: "exact", head: true });

        // buyers
        const { count: buyers } = await supabase
          .from("profiles")
          .select("*", { count: "exact", head: true })
          .eq("role", "buyer");

        // leads
        const { count: leads } = await supabase
          .from("leads")
          .select("*", { count: "exact", head: true });

        const totalUsers = users || 0;
        const totalLeads = leads || 0;

        const conversion =
          totalUsers > 0
            ? ((totalLeads / totalUsers) * 100).toFixed(1) + "%"
            : "0%";

        setStats({
          users: totalUsers,
          buyers: buyers || 0,
          matches: totalLeads,
          conversion,
        });
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-[48px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#0F2340] lg:text-[56px]">
          Dashboard Overview
        </h1>

        <p className="text-[18px] text-gray-500">
          Monitor your platform performance and key metrics
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Users"
          value={loading ? "..." : stats.users.toString()}
          subtext="Registered users"
          growth="+ live"
          icon={Users}
          iconBg="bg-blue-50"
          iconColor="text-blue-500"
        />

        <StatCard
          title="Qualified Buyers"
          value={loading ? "..." : stats.buyers.toString()}
          subtext="Buyer accounts"
          growth="+ live"
          icon={Target}
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />

        <StatCard
          title="Matches"
          value={loading ? "..." : stats.matches.toString()}
          subtext="Total leads"
          growth="+ live"
          icon={GitBranch}
          iconBg="bg-purple-50"
          iconColor="text-purple-500"
        />

        <StatCard
          title="Conversions"
          value={loading ? "..." : stats.conversion}
          subtext="Leads vs users"
          growth="calculated"
          icon={Activity}
          iconBg="bg-orange-50"
          iconColor="text-orange-500"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <UserGrowthChart />
        <NeedsAttention />
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <ConversionFunnel />
        <RecentActivity />
      </div>

      <LatestLeads />
    </div>
  );
}