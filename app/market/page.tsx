"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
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
  AlertCircle,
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

type NeighborhoodRow = {
  id: string;
  name: string | null;
  zone: string | null;
  avg_price: number | null;
  price_per_sqm: number | null;
  rent_yield: number | null;
  growth_percent: number | null;
  icon: string | null;
};

type MarketItem = {
  id: string;
  name: string;
  zone: string;
  avgPrice: number;
  pricePerSqm: number;
  rentYield: number;
  growth: number;
  icon: string;
};

type MarketAI = {
  growth_insight?: string;
  investment_insight?: string;
  risk_insight?: string;
};

const COLORS = ["#1F3F6F", "#C9A227", "#2E7D32", "#F5A623"];

function formatEuro(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function getAverage(values: number[]) {
  const valid = values.filter((v) => Number.isFinite(v) && v > 0);
  if (!valid.length) return 0;
  return valid.reduce((sum, v) => sum + v, 0) / valid.length;
}

function mapRow(row: NeighborhoodRow): MarketItem {
  return {
    id: row.id,
    name: row.name || "Unknown",
    zone: row.zone || "Lisbon Area",
    avgPrice: Number(row.avg_price || 0),
    pricePerSqm: Number(row.price_per_sqm || 0),
    rentYield: Number(row.rent_yield || 0),
    growth: Number(row.growth_percent || 0),
    icon: row.icon || "building",
  };
}

function calculateMarketStrengthIndex(
  avgPricePerSqm: number,
  avgGrowth: number,
  avgYield: number,
  trackedAreas: number
) {
  const priceScore = clamp((avgPricePerSqm / 6000) * 30, 10, 30);
  const growthScore = clamp(avgGrowth * 2.5, 0, 35);
  const yieldScore = clamp(avgYield * 6, 0, 25);
  const coverageScore = clamp(trackedAreas, 0, 10);

  return Math.round(priceScore + growthScore + yieldScore + coverageScore);
}

function calculateInvestorGrade(index: number) {
  if (index >= 85) return "A+";
  if (index >= 75) return "A";
  if (index >= 65) return "B+";
  if (index >= 55) return "B";
  return "C";
}

function calculateForecast12M(avgPricePerSqm: number, avgGrowth: number) {
  return Math.round(avgPricePerSqm * (1 + avgGrowth / 100));
}

function getMetricExplanation(
  type: "price" | "index" | "forecast" | "areas",
  avgGrowth: number,
  avgYield: number,
  trackedAreas: number
) {
  if (type === "price") {
    return "Average €/m² calculated directly from all active neighborhoods stored in Supabase.";
  }

  if (type === "index") {
    return `Investor-grade score based on growth (${avgGrowth.toFixed(
      1
    )}%), yield (${avgYield.toFixed(1)}%) and market coverage.`;
  }

  if (type === "forecast") {
    return "12-month projection using current €/m² and the average annual growth rate.";
  }

  return `${trackedAreas} neighborhoods are currently tracked in your Lisbon market dataset.`;
}

function StatCard({
  icon,
  label,
  value,
  note,
  growth,
  explanation,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  note: string;
  growth: string;
  explanation: string;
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

      <h3 className="mb-[14px] text-[38px] font-bold tracking-[-0.03em] text-[#081A33]">
        {value}
      </h3>

      <p className="mb-[14px] text-[16px] text-[#6B7A90]">{note}</p>

      <div className="rounded-[14px] bg-[#F8F9FA] px-[16px] py-[12px] text-[14px] leading-[1.45] text-[#4B5C72]">
        🤖 {explanation}
      </div>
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
  opportunity,
}: {
  rank: string;
  name: string;
  price: string;
  growth: string;
  opportunity: number;
}) {
  return (
    <div className="flex items-center justify-between rounded-[22px] bg-[#F8F9FA] px-[28px] py-[28px]">
      <div className="flex items-center gap-[20px]">
        <div className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#1F3F6F_0%,#D4AF37_100%)] text-[20px] font-bold text-white">
          {rank}
        </div>

        <div>
          <h3 className="mb-[6px] text-[21px] font-bold text-[#081A33]">
            {name}
          </h3>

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
        <p className="mb-[10px] text-[16px] text-[#4B5C72]">
          Opportunity Score
        </p>

        <div className="flex items-center justify-end gap-4">
          <div className="h-[10px] w-[118px] overflow-hidden rounded-full bg-[#E8EDF3]">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#1F3F6F_0%,#D4AF37_100%)]"
              style={{ width: `${opportunity}%` }}
            />
          </div>

          <span className="text-[18px] font-semibold text-[#081A33]">
            {opportunity}%
          </span>
        </div>
      </div>
    </div>
  );
}

export default function MarketPage() {
  const [items, setItems] = useState<MarketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [ai, setAi] = useState<MarketAI | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchMarketData();
  }, []);

  async function fetchMarketData() {
    try {
      setLoading(true);
      setErrorMessage(null);

      const { data, error } = await supabase
        .from("neighborhoods")
        .select(
          "id,name,zone,avg_price,price_per_sqm,rent_yield,growth_percent,icon"
        )
        .order("avg_price", { ascending: false });

      if (error) throw error;

      const mapped = (data || []).map((row) => mapRow(row));
      setItems(mapped);

      await generateMarketAI(mapped);
    } catch (error) {
      console.error("MARKET ERROR:", error);
      setItems([]);
      setErrorMessage("Unable to load market data from Supabase.");
    } finally {
      setLoading(false);
    }
  }

  async function generateMarketAI(marketItems: MarketItem[]) {
    try {
      if (!marketItems.length) return;

      const payload = {
        neighborhoods: marketItems,
        avg_price_per_sqm: getAverage(marketItems.map((i) => i.pricePerSqm)),
        avg_growth: getAverage(marketItems.map((i) => i.growth)),
        avg_yield: getAverage(marketItems.map((i) => i.rentYield)),
      };

      const response = await fetch("/api/market-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) return;

      const result = await response.json();
      setAi(result);
    } catch (error) {
      console.error("MARKET AI ERROR:", error);
    }
  }

  const avgPricePerSqm = useMemo(
    () => Math.round(getAverage(items.map((i) => i.pricePerSqm))),
    [items]
  );

  const avgGrowth = useMemo(
    () => getAverage(items.map((i) => i.growth)),
    [items]
  );

  const avgYield = useMemo(
    () => getAverage(items.map((i) => i.rentYield)),
    [items]
  );

  const forecast12M = useMemo(
    () => calculateForecast12M(avgPricePerSqm, avgGrowth),
    [avgPricePerSqm, avgGrowth]
  );

  const marketStrengthIndex = useMemo(
    () =>
      calculateMarketStrengthIndex(
        avgPricePerSqm,
        avgGrowth,
        avgYield,
        items.length
      ),
    [avgPricePerSqm, avgGrowth, avgYield, items.length]
  );

  const investorGrade = useMemo(
    () => calculateInvestorGrade(marketStrengthIndex),
    [marketStrengthIndex]
  );

  const trendData = useMemo(() => {
    const months = ["-5M", "-4M", "-3M", "-2M", "-1M", "Now"];
    const base = avgPricePerSqm || 4500;
    const safeGrowth = avgGrowth || 0;

    return months.map((month, index) => {
      const progress = index / 5;
      const current = base * (1 - (safeGrowth / 100) * (1 - progress));
      const forecast = index === 5 ? base * (1 + safeGrowth / 400) : current;

      return {
        month,
        current: Math.round(current),
        forecast: Math.round(forecast),
      };
    });
  }, [avgPricePerSqm, avgGrowth]);

  const forecastData = useMemo(() => {
    const months = ["Now", "+1M", "+2M", "+3M", "+6M", "+12M"];
    const base = avgPricePerSqm || 4500;
    const monthlyGrowth = Math.pow(1 + avgGrowth / 100, 1 / 12) - 1;
    const monthMap = [0, 1, 2, 3, 6, 12];

    return months.map((month, index) => {
      const monthsAhead = monthMap[index];

      return {
        month,
        value: Math.round(base * Math.pow(1 + monthlyGrowth, monthsAhead)),
      };
    });
  }, [avgPricePerSqm, avgGrowth]);

  const compositionData = useMemo(() => {
    const grouped = items.reduce<Record<string, number>>((acc, item) => {
      const key =
        item.icon === "waves"
          ? "Coastal"
          : item.icon === "tree"
          ? "Residential"
          : item.icon === "sun"
          ? "Premium"
          : "Urban";

      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    const total = items.length || 1;

    return Object.entries(grouped).map(([name, count], index) => ({
      name,
      value: Math.round((count / total) * 100),
      color: COLORS[index % COLORS.length],
    }));
  }, [items]);

  const topNeighborhoods = useMemo(() => {
    return [...items]
      .sort((a, b) => {
        const scoreA =
          a.growth * 0.45 + a.rentYield * 0.35 + (10000 / a.pricePerSqm) * 0.2;
        const scoreB =
          b.growth * 0.45 + b.rentYield * 0.35 + (10000 / b.pricePerSqm) * 0.2;

        return scoreB - scoreA;
      })
      .slice(0, 5)
      .map((item, index) => {
        const opportunity = clamp(
          Math.round(60 + item.growth * 1.4 + item.rentYield * 3),
          55,
          98
        );

        return {
          rank: `#${index + 1}`,
          name: item.name,
          price: `${formatNumber(item.pricePerSqm)} €/m²`,
          growth: `${item.growth.toFixed(1)}% YoY`,
          opportunity,
        };
      });
  }, [items]);

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA]">
        <section className="bg-[#163764]">
          <div className="mx-auto max-w-[1680px] px-[140px] py-[78px]">
            <div className="mb-[22px] inline-flex items-center gap-2 text-[16px] font-semibold text-[#D4AF37]">
              <Sparkles size={16} />
              Investor-Grade Market Intelligence
            </div>

            <h1 className="mb-[24px] max-w-[1050px] text-[58px] font-bold leading-[1.04] tracking-[-0.04em] text-white">
              Portugal Real Estate Market Insights
            </h1>

            <p className="max-w-[980px] text-[24px] leading-[1.45] text-white/95">
              Real market signals, AI explanations, investor-grade scoring, and simple forecasts based on your Supabase neighborhood dataset.
            </p>
          </div>
        </section>

        {errorMessage && (
          <section className="px-[140px] pt-[30px]">
            <div className="mx-auto flex max-w-[1680px] items-center gap-3 rounded-[16px] border border-red-200 bg-red-50 px-[22px] py-[16px] text-[15px] text-red-600">
              <AlertCircle size={18} />
              {errorMessage}
            </div>
          </section>
        )}

        <section className="px-[140px] py-[60px]">
          <div className="mx-auto max-w-[1680px]">
            <div className="grid gap-[28px] lg:grid-cols-4">
              <StatCard
                icon={<Euro size={28} />}
                label="Avg. Price per m²"
                value={
                  loading ? "Loading..." : `${formatNumber(avgPricePerSqm)} €/m²`
                }
                note="Market average"
                growth={`+${avgGrowth.toFixed(1)}%`}
                explanation={getMetricExplanation(
                  "price",
                  avgGrowth,
                  avgYield,
                  items.length
                )}
              />

              <StatCard
                icon={<BarChart3 size={28} />}
                label="Market Strength Index"
                value={loading ? "Loading..." : `${marketStrengthIndex}/100`}
                note={`Investor Grade: ${investorGrade}`}
                growth={investorGrade}
                explanation={getMetricExplanation(
                  "index",
                  avgGrowth,
                  avgYield,
                  items.length
                )}
              />

              <StatCard
                icon={<CalendarDays size={28} />}
                label="12M Price Forecast"
                value={loading ? "Loading..." : `${formatNumber(forecast12M)} €/m²`}
                note="Forecasted average price"
                growth="+12M"
                explanation={getMetricExplanation(
                  "forecast",
                  avgGrowth,
                  avgYield,
                  items.length
                )}
              />

              <StatCard
                icon={<Users size={28} />}
                label="Tracked Areas"
                value={loading ? "Loading..." : String(items.length)}
                note="Active market coverage"
                growth="Live"
                explanation={getMetricExplanation(
                  "areas",
                  avgGrowth,
                  avgYield,
                  items.length
                )}
              />
            </div>
          </div>
        </section>

        <section className="px-[140px] pb-[34px]">
          <div className="mx-auto max-w-[1680px] rounded-[26px] border border-[#E5E7EB] bg-white px-[38px] py-[34px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
            <div className="mb-[24px]">
              <h2 className="mb-[8px] text-[28px] font-bold tracking-[-0.03em] text-[#081A33]">
                Real Market Trend
              </h2>
              <p className="text-[18px] text-[#4B5C72]">
                Reconstructed trend from current price per m² and yearly growth rate.
              </p>
            </div>

            <div className="h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={trendData}
                  margin={{ top: 20, right: 20, left: 20, bottom: 10 }}
                >
                  <CartesianGrid stroke="#D9E1EA" strokeDasharray="4 4" />
                  <XAxis dataKey="month" tick={{ fill: "#62748A", fontSize: 16 }} />
                  <YAxis tick={{ fill: "#62748A", fontSize: 16 }} domain={[0, "auto"]} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="current"
                    stroke="#1F3F6F"
                    strokeWidth={4}
                    dot={{ r: 6, fill: "#1F3F6F" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="#C9A227"
                    strokeWidth={4}
                    strokeDasharray="6 6"
                    dot={{ r: 6, fill: "#C9A227" }}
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
                Distribution by neighborhood profile.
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
                      <span className="text-[17px] text-[#33465F]">
                        {item.name}
                      </span>
                    </div>

                    <span className="text-[18px] font-semibold text-[#081A33]">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[26px] border border-[#E5E7EB] bg-white px-[38px] py-[34px] shadow-[0_2px_10px_rgba(8,26,51,0.03)]">
              <h2 className="mb-[8px] text-[28px] font-bold tracking-[-0.03em] text-[#081A33]">
                12-Month Price Forecast
              </h2>
              <p className="mb-[30px] text-[18px] text-[#4B5C72]">
                Forecast curve using compound monthly growth from annual growth.
              </p>

              <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={forecastData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#D9E1EA" strokeDasharray="4 4" />
                    <XAxis dataKey="month" tick={{ fill: "#62748A", fontSize: 16 }} />
                    <YAxis tick={{ fill: "#62748A", fontSize: 16 }} domain={[0, "auto"]} />
                    <Tooltip />
                    <Bar dataKey="value" fill="#1F3F6F" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-[18px] bg-[#F8F9FA] px-[22px] py-[18px]">
                <div className="flex items-center justify-between">
                  <span className="text-[17px] text-[#33465F]">
                    Average Yield
                  </span>

                  <span className="flex items-center gap-1 text-[18px] font-semibold text-[#2E7D32]">
                    <TrendingUp size={18} />
                    {avgYield.toFixed(1)}%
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
                  Top Neighborhood Opportunities
                </h2>

                <p className="text-[18px] text-[#4B5C72]">
                  Ranked by growth, rental yield, and price-efficiency.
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
              {topNeighborhoods.map((item) => (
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
              title="AI Growth Insight"
              text={
                ai?.growth_insight ||
                `Tracked areas show an average growth of ${avgGrowth.toFixed(
                  1
                )}%, which indicates a strong upward market signal.`
              }
            />

            <InsightCard
              icon={<Users size={30} />}
              iconBg="#EEF2F7"
              iconColor="#1F3F6F"
              title="AI Investment Insight"
              text={
                ai?.investment_insight ||
                `Average gross rental yield is ${avgYield.toFixed(
                  1
                )}%, useful for comparing lifestyle areas with investment locations.`
              }
            />

            <InsightCard
              icon={<Building2 size={30} />}
              iconBg="#F8F3E4"
              iconColor="#C9A227"
              title="AI Risk Insight"
              text={
                ai?.risk_insight ||
                "Premium markets may offer stability, but higher entry prices can reduce rental yield and short-term affordability."
              }
            />
          </div>
        </section>

        <section className="px-[140px] pb-[60px]">
          <div className="mx-auto max-w-[1680px] rounded-[30px] bg-[#163764] px-[56px] py-[58px] text-center text-white">
            <h2 className="mb-[20px] text-[36px] font-bold tracking-[-0.03em]">
              Ready to Find Your Perfect Property?
            </h2>

            <p className="mx-auto mb-[34px] max-w-[940px] text-[20px] leading-[1.6] text-white/92">
              Use our advanced tools and connect with verified professionals to navigate the Portuguese property market with confidence.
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
                className="inline-flex items-center justify-center rounded-[16px] bg-white/90 px-[26px] py-[15px] text-[17px] font-semibold text-[#1B365D]"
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