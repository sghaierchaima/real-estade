import { Activity, GitBranch, Target, Users } from "lucide-react";
import StatCard from "../dashboard/stat-card";
import UserGrowthChart from "../dashboard/user-growth-chart";
import NeedsAttention from "../dashboard/needs-attention";
import ConversionFunnel from "../dashboard/conversion-funnel";
import RecentActivity from "../dashboard/recent-activity";
import LatestLeads from "../dashboard/latest-leads";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-[48px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#0F2340] lg:text-[56px]">
          Dashboard Overview
        </h1>

        <p className="text-[18px] font-normal leading-7 text-gray-500">
          Monitor your platform performance and key metrics
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Users"
          value="2,547"
          subtext="+127 this month"
          growth="+12.5%"
          icon={Users}
          iconBg="bg-blue-50"
          iconColor="text-blue-500"
        />

        <StatCard
          title="Qualified Buyers"
          value="234"
          subtext="+18 this month"
          growth="+8.3%"
          icon={Target}
          iconBg="bg-green-50"
          iconColor="text-green-600"
        />

        <StatCard
          title="Matches"
          value="89"
          subtext="+12 this month"
          growth="+15.6%"
          icon={GitBranch}
          iconBg="bg-purple-50"
          iconColor="text-purple-500"
        />

        <StatCard
          title="Conversions"
          value="23.4%"
          subtext="+3.2% this month"
          growth="vs last month"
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