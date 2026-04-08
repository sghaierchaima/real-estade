"use client";

import { useMemo, useState, type ElementType, type ReactNode } from "react";
import {
  CalendarDays,
  BarChart3,
  DollarSign,
  Users,
  Target,
  TrendingUp,
} from "lucide-react";

const topStats = [
  {
    title: "Total Revenue",
    value: "€84,250",
    change: "+12.5%",
    icon: DollarSign,
  },
  {
    title: "User Growth",
    value: "+127",
    change: "This month",
    icon: Users,
  },
  {
    title: "Conversion Rate",
    value: "23.4%",
    change: "+3.2%",
    icon: Target,
  },
  {
    title: "Avg. Session",
    value: "8.5 min",
    change: "+1.2 min",
    icon: BarChart3,
  },
];

const growthData = [
  { month: "Sep", totalUsers: 1250, activeUsers: 1250 },
  { month: "Oct", totalUsers: 1500, activeUsers: 1500 },
  { month: "Nov", totalUsers: 1756, activeUsers: 1756 },
  { month: "Dec", totalUsers: 2011, activeUsers: 2011 },
  { month: "Jan", totalUsers: 2289, activeUsers: 1756 },
  { month: "Feb", totalUsers: 2600, activeUsers: 2600 },
];

const toolUsage = [
  { label: "Mortgage Calc", shortLabel: "Mortgage Calc", value: 4800 },
  { label: "Affordability", shortLabel: "", value: 3600 },
  { label: "Neighborhood", shortLabel: "Neighborhood", value: 3200 },
  { label: "Price Checker", shortLabel: "", value: 2100 },
  { label: "True Cost", shortLabel: "True Cost", value: 1850 },
  { label: "Valuation", shortLabel: "Valuation", value: 1550 },
];

const tierData = [
  { label: "Free", value: "1823 (72%)", color: "#7C8794" },
  { label: "Explorer", value: "490 (19%)", color: "#2877C9" },
  { label: "Insider", value: "234 (9%)", color: "#C9A227" },
];

const funnelData = [
  { label: "Visitors", value: "12847 (100%)", width: "100%" },
  { label: "Tool Users", value: "5234 (41%)", width: "41%" },
  { label: "Registered", value: "2547 (20%)", width: "20%" },
  { label: "Active Users", value: "1823 (14%)", width: "14%" },
  { label: "Matched", value: "89 (0.7%)", width: "0.7%" },
];

const topContent = [
  {
    value: "4,852",
    title: "Mortgage Calculator",
    change: "+18%",
  },
  {
    value: "3,621",
    title: "Affordability Calculator",
    change: "+12%",
  },
  {
    value: "2,847",
    title: "Golden Visa Guide",
    change: "+25%",
  },
];

function StatCard({
  title,
  value,
  change,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  icon: ElementType;
}) {
  return (
    <div className="rounded-[22px] border border-[#E6EAF0] bg-white px-8 py-7 shadow-[0_2px_10px_rgba(16,24,40,0.03)]">
      <div className="flex items-start justify-between">
        <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#EEF1F5]">
          <Icon className="h-[24px] w-[24px] text-[#213B67]" strokeWidth={1.9} />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3 py-1 text-[13px] font-semibold text-[#16803C]">
          <TrendingUp className="h-[13px] w-[13px]" strokeWidth={2.2} />
          {change}
        </div>
      </div>

      <div className="mt-12 text-[35px] font-semibold leading-none tracking-[-0.03em] text-[#0F2340]">
        {value}
      </div>

      <p className="mt-10 text-[17px] font-normal text-[#475467]">{title}</p>
    </div>
  );
}

function SectionCard({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[24px] border border-[#E6EAF0] bg-white px-8 py-8 shadow-[0_2px_10px_rgba(16,24,40,0.03)] ${className}`}
    >
      <h3 className="text-[22px] font-semibold leading-none tracking-[-0.03em] text-[#0F2340]">
        {title}
      </h3>

      {subtitle ? (
        <p className="mt-3 text-[16px] text-[#667085]">{subtitle}</p>
      ) : null}

      {children}
    </div>
  );
}

function UserGrowthChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(4);

  const chartWidth = 700;
  const chartHeight = 300;
  const leftPad = 84;
  const rightPad = 28;
  const topPad = 18;
  const bottomPad = 48;
  const innerWidth = chartWidth - leftPad - rightPad;
  const innerHeight = chartHeight - topPad - bottomPad;

  const maxValue = 2600;
  const minValue = 0;

  const totalPoints = useMemo(() => {
    return growthData.map((item, index) => {
      const x = leftPad + (index * innerWidth) / (growthData.length - 1);
      const y =
        topPad +
        innerHeight -
        ((item.totalUsers - minValue) / (maxValue - minValue)) * innerHeight;

      return { ...item, x, y };
    });
  }, [innerWidth, innerHeight]);

  const activePoints = useMemo(() => {
    return growthData.map((item, index) => {
      const x = leftPad + (index * innerWidth) / (growthData.length - 1);
      const y =
        topPad +
        innerHeight -
        ((item.activeUsers - minValue) / (maxValue - minValue)) * innerHeight;

      return { ...item, x, y };
    });
  }, [innerWidth, innerHeight]);

  const totalPolyline = totalPoints.map((p) => `${p.x},${p.y}`).join(" ");
  const activePolyline = activePoints.map((p) => `${p.x},${p.y}`).join(" ");

  const axisLabels = [2600, 1950, 1300, 650, 0];

  return (
    <SectionCard
      title="User Growth"
      subtitle="Total users vs active users over time"
      className="min-h-[560px]"
    >
      <div className="mt-8">
        <div className="relative h-[390px] w-full">
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-full w-full">
            <g stroke="#E5E7EB" strokeDasharray="4 4">
              {[0, 1, 2, 3, 4].map((i) => {
                const y = topPad + (i * innerHeight) / 4;
                return (
                  <line
                    key={`h-${i}`}
                    x1={leftPad}
                    y1={y}
                    x2={chartWidth - rightPad}
                    y2={y}
                  />
                );
              })}
            </g>

            <g stroke="#E5E7EB" strokeDasharray="4 4">
              {totalPoints.map((p, i) => (
                <line
                  key={`v-${i}`}
                  x1={p.x}
                  y1={topPad}
                  x2={p.x}
                  y2={topPad + innerHeight}
                />
              ))}
            </g>

            <line
              x1={leftPad}
              y1={topPad + innerHeight}
              x2={chartWidth - rightPad}
              y2={topPad + innerHeight}
              stroke="#98A2B3"
              strokeWidth="1.2"
            />
            <line
              x1={leftPad}
              y1={topPad}
              x2={leftPad}
              y2={topPad + innerHeight}
              stroke="#98A2B3"
              strokeWidth="1.2"
            />

            <polyline
              fill="none"
              stroke="#1D3B69"
              strokeWidth="3"
              points={totalPolyline}
              className="transition-all duration-200"
            />
            <polyline
              fill="none"
              stroke="#C89E1B"
              strokeWidth="3"
              points={activePolyline}
              className="transition-all duration-200"
            />

            {totalPoints.map((p, i) => (
              <circle
                key={`total-${p.month}`}
                cx={p.x}
                cy={p.y}
                r={activeIndex === i ? 4.6 : 3.8}
                fill="#1D3B69"
                stroke="white"
                strokeWidth="2"
                className="transition-all duration-150"
              />
            ))}

            {activePoints.map((p, i) => (
              <circle
                key={`active-${p.month}`}
                cx={p.x}
                cy={p.y}
                r={activeIndex === i ? 5 : 4.1}
                fill="white"
                stroke="#C89E1B"
                strokeWidth="2.8"
                className="transition-all duration-150"
              />
            ))}

            <g fill="#667085" fontSize="14">
              {axisLabels.map((label, index) => {
                const y = topPad + (index * innerHeight) / 4 + 5;
                return (
                  <text key={label} x={leftPad - 10} y={y} textAnchor="end">
                    {label}
                  </text>
                );
              })}
            </g>

            <g fill="#667085" fontSize="14">
              {totalPoints.map((p) => (
                <text
                  key={`label-${p.month}`}
                  x={p.x}
                  y={topPad + innerHeight + 24}
                  textAnchor="middle"
                >
                  {p.month}
                </text>
              ))}
            </g>
          </svg>

          <div className="absolute inset-0">
            {totalPoints.map((p, i) => (
              <button
                key={`hover-${p.month}`}
                type="button"
                className="absolute h-full w-[62px] -translate-x-1/2 bg-transparent"
                style={{ left: p.x, top: 0 }}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(4)}
                aria-label={p.month}
              />
            ))}
          </div>

          {activeIndex !== null && (
            <div
              className="pointer-events-none absolute z-20 min-w-[206px] rounded-none border border-[#D0D5DD] bg-white px-4 py-4 shadow-[0_8px_20px_rgba(16,24,40,0.08)]"
              style={{
                left: `${Math.min(totalPoints[activeIndex].x - 70, 420)}px`,
                top: `${Math.max(activePoints[activeIndex].y - 10, 65)}px`,
              }}
            >
              <p className="text-[16px] font-medium text-[#0F2340]">
                {growthData[activeIndex].month}
              </p>
              <p className="mt-3 text-[15px] text-[#1D3B69]">
                Total Users : {growthData[activeIndex].totalUsers}
              </p>
              <p className="mt-2 text-[15px] text-[#C89E1B]">
                Active Users : {growthData[activeIndex].activeUsers}
              </p>
            </div>
          )}
        </div>

        <div className="mt-2 flex items-center justify-center gap-5 text-[15px]">
          <div className="flex items-center gap-2 text-[#1D3B69]">
            <span className="relative block h-[10px] w-[18px]">
              <span className="absolute left-0 top-1/2 h-[2.5px] w-full -translate-y-1/2 rounded-full bg-[#1D3B69]" />
              <span className="absolute left-1/2 top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#1D3B69]" />
            </span>
            Total Users
          </div>

          <div className="flex items-center gap-2 text-[#C89E1B]">
            <span className="relative block h-[10px] w-[18px]">
              <span className="absolute left-0 top-1/2 h-[2.5px] w-full -translate-y-1/2 rounded-full bg-[#C89E1B]" />
              <span className="absolute left-1/2 top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2px] border-[#C89E1B] bg-white" />
            </span>
            Active Users
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function ToolUsageChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxValue = 6000;
  const ticks = [6000, 4500, 3000, 1500, 0];

  return (
    <SectionCard
      title="Tool Usage"
      subtitle="Most popular tools by usage count"
      className="min-h-[560px]"
    >
      <div className="mt-8 h-[390px]">
        <div className="relative h-full w-full pl-[72px] pr-4">
          <div className="absolute left-[72px] right-4 top-0 bottom-[48px] border-b border-l border-[#98A2B3]">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="absolute left-0 right-0 border-t border-dashed border-[#E5E7EB]"
                style={{ top: `${(i * 100) / 4}%` }}
              />
            ))}

            {toolUsage.map((_, i) => (
              <div
                key={`grid-${i}`}
                className="absolute top-0 bottom-0 border-l border-dashed border-[#E5E7EB]"
                style={{ left: `${(i * 100) / (toolUsage.length - 1)}%` }}
              />
            ))}
          </div>

          <div className="absolute left-0 top-0 bottom-[48px] flex w-[58px] flex-col justify-between text-right text-[14px] text-[#667085]">
            {ticks.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>

          <div className="relative z-10 flex h-full items-end gap-5">
            {toolUsage.map((item, index) => {
              const isActive = activeIndex === index;
              const height = (item.value / maxValue) * 320;

              return (
                <div
                  key={item.label}
                  className="relative flex flex-1 flex-col items-center justify-end"
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {isActive && (
                    <div className="absolute bottom-[170px] z-20 min-w-[150px] border border-[#D0D5DD] bg-white px-4 py-3 shadow-[0_8px_20px_rgba(16,24,40,0.08)]">
                      <p className="text-[14px] font-medium text-[#0F2340]">
                        {item.label}
                      </p>
                      <p className="mt-2 text-[14px] text-[#1D3B69]">
                        uses : {item.value}
                      </p>
                    </div>
                  )}

                  <div className="flex h-[320px] w-full items-end justify-center">
                    <div
                      className={`w-full max-w-[84px] rounded-t-[2px] transition-all duration-200 ${
                        isActive ? "bg-[#2E4E7E]" : "bg-[#213F6F]"
                      }`}
                      style={{ height }}
                    />
                  </div>

                  <p className="mt-4 min-h-[44px] text-center text-[15px] leading-5 text-[#667085]">
                    {item.shortLabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function TierChart() {
  return (
    <SectionCard
      title="User Tier Distribution"
      subtitle="Breakdown of users by tier level"
      className="min-h-[430px]"
    >
      <div className="mt-10 flex flex-col items-center gap-12 xl:flex-row xl:items-center xl:justify-between">
        <div className="mx-auto flex w-full justify-center xl:justify-start">
          <div
            className="h-[232px] w-[232px] rounded-full"
            style={{
              background:
                "conic-gradient(#7C8794 0deg 259deg, #2877C9 259deg 327deg, #C9A227 327deg 360deg)",
            }}
          />
        </div>

        <div className="w-full max-w-[292px] space-y-5">
          {tierData.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <span
                  className="h-[16px] w-[16px] rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[18px] text-[#344054]">{item.label}</span>
              </div>
              <span className="text-[18px] font-semibold text-[#0F2340]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

function ConversionFunnel() {
  return (
    <SectionCard
      title="Conversion Funnel"
      subtitle="User journey from visitor to match"
      className="min-h-[430px]"
    >
      <div className="mt-12 space-y-7">
        {funnelData.map((item) => (
          <div key={item.label}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="text-[18px] font-medium text-[#0F2340]">
                {item.label}
              </span>
              <span className="text-[18px] text-[#475467]">{item.value}</span>
            </div>

            <div className="h-[16px] w-full overflow-hidden rounded-full bg-[#D1D5DB]">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,#1D3B69_0%,#C89E1B_100%)]"
                style={{ width: item.width, minWidth: item.label === "Matched" ? 3 : undefined }}
              />
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0F2340]">
            Analytics & Reports
          </h1>
          <p className="mt-3 text-[18px] text-[#667085]">
            Platform performance and insights
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button className="inline-flex h-[46px] items-center gap-3 rounded-[16px] border border-[#D0D5DD] bg-white px-5 text-[16px] font-medium text-[#0F2340]">
            <CalendarDays className="h-[18px] w-[18px]" />
            Last 30 Days
          </button>

          <button className="inline-flex h-[46px] items-center rounded-[16px] border border-[#D0D5DD] bg-white px-5 text-[16px] font-medium text-[#0F2340]">
            Export Report
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {topStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <UserGrowthChart />
        <ToolUsageChart />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <TierChart />
        <ConversionFunnel />
      </div>

      <SectionCard
        title="Top Performing Content"
        subtitle="Most engaging pages and resources"
        className="min-h-[310px]"
      >
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {topContent.map((item) => (
            <div
              key={item.title}
              className="rounded-[20px] bg-[#F8FAFC] px-7 py-6"
            >
              <div className="text-[33px] font-semibold leading-none tracking-[-0.03em] text-[#0F2340]">
                {item.value}
              </div>

              <p className="mt-4 text-[17px] text-[#475467]">{item.title}</p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3 py-1.5 text-[14px] font-semibold text-[#16A34A]">
                <TrendingUp className="h-4 w-4" />
                {item.change}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}