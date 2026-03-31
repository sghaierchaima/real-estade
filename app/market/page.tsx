"use client";

import Navbar from "../../app/components/layout/navbar";
import Footer from "../../app/components/layout/footer";
import Link from "next/link";
import {
  Sparkles,
  Euro,
  BarChart3,
  CalendarDays,
  Users,
  MapPin,
  TrendingUp,
  Building2,
  Home,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const trendData = [
  { month: "Jan", lisbon: 4250, porto: 2800, algarve: 3500 },
  { month: "Feb", lisbon: 4320, porto: 2850, algarve: 3580 },
  { month: "Mar", lisbon: 4450, porto: 2900, algarve: 3620 },
  { month: "Apr", lisbon: 4580, porto: 2950, algarve: 3670 },
  { month: "May", lisbon: 4720, porto: 3000, algarve: 3750 },
  { month: "Jun", lisbon: 4800, porto: 3080, algarve: 3820 },
];

const volumeData = [
  { month: "Jan", value: 3200 },
  { month: "Feb", value: 3400 },
  { month: "Mar", value: 3800 },
  { month: "Apr", value: 4050 },
  { month: "May", value: 4480 },
  { month: "Jun", value: 4800 },
];

const compositionData = [
  { name: "Apartments", value: 45, color: "#1F3F6F" },
  { name: "Houses", value: 30, color: "#C9A227" },
  { name: "Villas", value: 15, color: "#2E7D32" },
  { name: "Penthouses", value: 10, color: "#F5A623" },
];

const neighborhoods = [
  { rank: "#1", name: "Príncipe Real", price: "€5200/m²", growth: "8.5% YoY", popularity: 95 },
  { rank: "#2", name: "Chiado", price: "€5800/m²", growth: "7.2% YoY", popularity: 92 },
  { rank: "#3", name: "Alfama", price: "€4500/m²", growth: "9.1% YoY", popularity: 88 },
  { rank: "#4", name: "Cascais", price: "€4800/m²", growth: "6.8% YoY", popularity: 90 },
  { rank: "#5", name: "Parque das Nações", price: "€4200/m²", growth: "10.2% YoY", popularity: 85 },
];

function StatCard({
  icon,
  label,
  value,
  note,
  growth,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
  growth: string;
}) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[30px] py-[28px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
      <div className="mb-[30px] flex items-start justify-between">
        <div className="flex h-[56px] w-[56px] items-center justify-center rounded-[16px] bg-[linear-gradient(135deg,#1F3F6F_0%,#D4AF37_100%)] text-white">
          {icon}
        </div>

        <div className="flex items-center gap-1 text-[16px] font-semibold text-[#2E7D32]">
          <TrendingUp size={15} />
          {growth}
        </div>
      </div>

      <p className="mb-[26px] text-[18px] text-[#3F536E]">{label}</p>
      <h3 className="mb-[18px] text-[38px] font-bold tracking-[-0.03em] text-[#081A33]">
        {value}
      </h3>
      <p className="text-[16px] text-[#6B7A90]">{note}</p>
    </div>
  );
}

function InsightCard({
  icon,
  iconBg,
  iconColor,
  title,
  text,
}: {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[30px] py-[30px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
      <div
        className="mb-[28px] flex h-[58px] w-[58px] items-center justify-center rounded-[16px]"
        style={{ backgroundColor: iconBg, color: iconColor }}
      >
        {icon}
      </div>

      <h3 className="mb-[20px] text-[22px] font-bold tracking-[-0.02em] text-[#081A33]">
        {title}
      </h3>

      <p className="text-[18px] leading-[1.65] text-[#4B5C72]">{text}</p>
    </div>
  );
}

function NeighborhoodRow({
  rank,
  name,
  price,
  growth,
  popularity,
}: {
  rank: string;
  name: string;
  price: string;
  growth: string;
  popularity: number;
}) {
  return (
    <div className="flex items-center justify-between rounded-[22px] bg-[#F8F9FA] px-[28px] py-[28px]">
      <div className="flex items-center gap-[20px]">
        <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#1F3F6F_0%,#D4AF37_100%)] text-[20px] font-bold text-white">
          {rank}
        </div>

        <div>
          <h3 className="mb-[6px] text-[21px] font-bold text-[#081A33]">{name}</h3>
          <div className="flex items-center gap-[24px] text-[17px]">
            <span className="text-[#4B5C72]">{price}</span>
            <span className="flex items-center gap-1 text-[#2E7D32]">
              <TrendingUp size={16} />
              {growth}
            </span>
          </div>
        </div>
      </div>

      <div className="min-w-[180px] text-right">
        <p className="mb-[10px] text-[16px] text-[#4B5C72]">Popularity</p>
        <div className="flex items-center justify-end gap-4">
          <div className="h-[10px] w-[118px] overflow-hidden rounded-full bg-[#E8EDF3]">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#1F3F6F_0%,#D4AF37_100%)]"
              style={{ width: `${popularity}%` }}
            />
          </div>
          <span className="text-[18px] font-semibold text-[#081A33]">{popularity}%</span>
        </div>
      </div>
    </div>
  );
}

export default function MarketPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA]">
        <section className="bg-[#163764]">
          <div className="mx-auto max-w-[1680px] px-[140px] py-[78px]">
            <div className="mb-[22px] inline-flex items-center gap-2 text-[16px] font-semibold text-[#D4AF37]">
              <Sparkles size={16} />
              Updated Daily
            </div>

            <h1 className="mb-[24px] max-w-[1050px] text-[58px] font-bold leading-[1.04] tracking-[-0.04em] text-white">
              Portugal Real Estate Market Insights
            </h1>

            <p className="max-w-[980px] text-[24px] leading-[1.45] text-white/95">
              Real-time market data, trends, and analysis to help you make informed property
              investment decisions
            </p>
          </div>
        </section>

        <section className="px-[140px] py-[60px]">
          <div className="mx-auto max-w-[1680px]">
            <div className="grid gap-[28px] lg:grid-cols-4">
              <StatCard
                icon={<Euro size={28} />}
                label="Avg. Price per m²"
                value="€4,850"
                note="Lisbon, June 2026"
                growth="5.2%"
              />

              <StatCard
                icon={<BarChart3 size={28} />}
                label="Market Volume"
                value="4,800"
                note="Transactions this month"
                growth="8.1%"
              />

              <StatCard
                icon={<CalendarDays size={28} />}
                label="Avg. Days on Market"
                value="42 days"
                note="Faster sales"
                growth="12.5%"
              />

              <StatCard
                icon={<Users size={28} />}
                label="Foreign Buyers"
                value="38%"
                note="Of total purchases"
                growth="3.2%"
              />
            </div>
          </div>
        </section>

        <section className="px-[140px] pb-[34px]">
          <div className="mx-auto max-w-[1680px] rounded-[26px] border border-[#E5E7EB] bg-white px-[38px] py-[34px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
            <div className="mb-[24px] flex items-start justify-between">
              <div>
                <h2 className="mb-[8px] text-[28px] font-bold tracking-[-0.03em] text-[#081A33]">
                  Price Trends by Region
                </h2>
                <p className="text-[18px] text-[#4B5C72]">
                  Average price per m² over the last 6 months
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button className="rounded-full bg-[#1F3F6F] px-[18px] py-[7px] text-[15px] font-semibold text-white">
                  Lisbon
                </button>
                <button className="rounded-full bg-[#C9A227] px-[18px] py-[7px] text-[15px] font-semibold text-white">
                  Porto
                </button>
                <button className="rounded-full bg-[#2E7D32] px-[18px] py-[7px] text-[15px] font-semibold text-white">
                  Algarve
                </button>
              </div>
            </div>

            <div className="h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 20, right: 20, left: 20, bottom: 10 }}>
                  <CartesianGrid stroke="#D9E1EA" strokeDasharray="4 4" />
                  <XAxis dataKey="month" tick={{ fill: "#62748A", fontSize: 16 }} />
                  <YAxis tick={{ fill: "#62748A", fontSize: 16 }} domain={[0, 6000]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="lisbon"
                    stroke="#1F3F6F"
                    strokeWidth={4}
                    dot={{ r: 6, fill: "#1F3F6F" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="porto"
                    stroke="#C9A227"
                    strokeWidth={4}
                    dot={{ r: 6, fill: "#C9A227" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="algarve"
                    stroke="#2E7D32"
                    strokeWidth={4}
                    dot={{ r: 6, fill: "#2E7D32" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="px-[140px] pb-[34px]">
          <div className="mx-auto grid max-w-[1680px] gap-[28px] lg:grid-cols-2">
            <div className="rounded-[26px] border border-[#E5E7EB] bg-white px-[38px] py-[34px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
              <h2 className="mb-[8px] text-[28px] font-bold tracking-[-0.03em] text-[#081A33]">
                Market Composition
              </h2>
              <p className="mb-[30px] text-[18px] text-[#4B5C72]">
                Distribution by property type
              </p>

              <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={compositionData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={95}
                      outerRadius={140}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {compositionData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="grid gap-[14px] md:grid-cols-2">
                {compositionData.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-[18px] bg-[#F8F9FA] px-[20px] py-[14px]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-[16px] w-[16px] rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[17px] text-[#33465F]">{item.name}</span>
                    </div>
                    <span className="text-[18px] font-semibold text-[#081A33]">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[26px] border border-[#E5E7EB] bg-white px-[38px] py-[34px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
              <h2 className="mb-[8px] text-[28px] font-bold tracking-[-0.03em] text-[#081A33]">
                Transaction Volume
              </h2>
              <p className="mb-[30px] text-[18px] text-[#4B5C72]">Monthly sales activity</p>

              <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={volumeData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid stroke="#D9E1EA" strokeDasharray="4 4" />
                    <XAxis dataKey="month" tick={{ fill: "#62748A", fontSize: 16 }} />
                    <YAxis tick={{ fill: "#62748A", fontSize: 16 }} domain={[0, 6000]} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#1F3F6F" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-[18px] bg-[#F8F9FA] px-[22px] py-[18px]">
                <div className="flex items-center justify-between">
                  <span className="text-[17px] text-[#33465F]">YoY Growth</span>
                  <span className="flex items-center gap-1 text-[18px] font-semibold text-[#2E7D32]">
                    <TrendingUp size={18} />
                    +18.5%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-[140px] pb-[34px]">
          <div className="mx-auto max-w-[1680px] rounded-[26px] border border-[#E5E7EB] bg-white px-[38px] py-[34px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
            <div className="mb-[24px] flex items-start justify-between">
              <div>
                <h2 className="mb-[8px] text-[28px] font-bold tracking-[-0.03em] text-[#081A33]">
                  Top Neighborhoods
                </h2>
                <p className="text-[18px] text-[#4B5C72]">
                  Most popular areas ranked by demand and growth
                </p>
              </div>

              <Link
                href="/tools/neighborhood-finder"
                className="inline-flex items-center gap-3 rounded-[16px] border border-[#D7DEE8] bg-[#F8F9FA] px-[18px] py-[12px] text-[16px] font-medium text-[#1B365D]"
              >
                Explore All
                <MapPin size={18} />
              </Link>
            </div>

            <div className="space-y-[20px]">
              {neighborhoods.map((item) => (
                <NeighborhoodRow key={item.rank} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-[140px] pb-[34px]">
          <div className="mx-auto grid max-w-[1680px] gap-[28px] lg:grid-cols-3">
            <InsightCard
              icon={<TrendingUp size={30} />}
              iconBg="#EAF3EA"
              iconColor="#2E7D32"
              title="Strong Growth Expected"
              text="Analysts predict 12-15% price growth in Lisbon premium areas over the next 18 months"
            />

            <InsightCard
              icon={<Users size={30} />}
              iconBg="#EEF2F7"
              iconColor="#1F3F6F"
              title="International Demand"
              text="Foreign buyers now represent 38% of all transactions, up from 32% last year"
            />

            <InsightCard
              icon={<Building2 size={30} />}
              iconBg="#F8F3E4"
              iconColor="#C9A227"
              title="Limited Supply"
              text="New construction permits down 8%, creating supply constraints in popular neighborhoods"
            />
          </div>
        </section>

        <section className="px-[140px] pb-[60px]">
          <div className="mx-auto max-w-[1680px] rounded-[30px] bg-[#163764] px-[56px] py-[58px] text-center text-white">
            <h2 className="mb-[20px] text-[36px] font-bold tracking-[-0.03em]">
              Ready to Find Your Perfect Property?
            </h2>

            <p className="mx-auto mb-[34px] max-w-[940px] text-[20px] leading-[1.6] text-white/92">
              Use our advanced tools and connect with verified professionals to navigate the
              Portuguese property market with confidence
            </p>

            <div className="flex items-center justify-center gap-5">
              <Link
                href="/properties"
                className="inline-flex items-center justify-center gap-3 rounded-[16px] bg-[#C9A227] px-[26px] py-[15px] text-[17px] font-semibold text-white no-underline transition hover:text-white"
              >
                Browse Properties
                <Home size={18} />
              </Link>

              <Link
                href="/tools"
                className="inline-flex items-center justify-center rounded-[16px] bg-white/90 px-[26px] py-[15px] text-[17px] font-semibold text-[#D7D7D7]"
              >
                Explore Tools
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}