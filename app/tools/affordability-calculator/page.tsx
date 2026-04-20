"use client";

import { useMemo, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import {
  DollarSign,
  Save,
  Heart,
  TriangleAlert,
  ArrowRight,
  CircleCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Bar,
} from "recharts";

function formatEuro(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatMonthly(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function AffordabilityCalculatorPage() {
  const [annualIncome, setAnnualIncome] = useState(75000);
  const [monthlyDebts, setMonthlyDebts] = useState(500);
  const [downPayment, setDownPayment] = useState(60000);
  const [interestRate, setInterestRate] = useState(3.5);
  const [saving, setSaving] = useState(false);

  const results = useMemo(() => {
    const monthlyIncome = annualIncome / 12;

    const debtToIncome =
      monthlyIncome > 0 ? (monthlyDebts / monthlyIncome) * 100 : 0;

    const comfortableMonthlyHousing = monthlyIncome * 0.3 - monthlyDebts;
    const maximumMonthlyHousing = monthlyIncome * 0.4 - monthlyDebts;

    const safeHousing = Math.max(comfortableMonthlyHousing, 0);
    const maxHousing = Math.max(maximumMonthlyHousing, 0);

    const recommendedBudget = safeHousing * 300 + downPayment;
    const maximumBudget = maxHousing * 300 + downPayment;

    const allocationData = [
      { name: "Housing", value: 28, color: "#1B365D" },
      { name: "Debt", value: 8, color: "#C9A227" },
      { name: "Other", value: 64, color: "#6B7280" },
    ];

    const budgetChart = [
      {
        name: "Recommended",
        value: Math.round(recommendedBudget),
        fill: "#2E7D32",
      },
      {
        name: "Maximum",
        value: Math.round(maximumBudget),
        fill: "#F5A623",
      },
    ];

    let riskLabel = "Low Risk";
    let riskText = "Excellent financial position for buying";
    let riskBg = "#EEF6EF";
    let riskColor = "#2E7D32";

    if (debtToIncome >= 20 && debtToIncome < 35) {
      riskLabel = "Moderate Risk";
      riskText = "Manageable, but keep a close eye on monthly obligations";
      riskBg = "#FFF7E8";
      riskColor = "#F5A623";
    }

    if (debtToIncome >= 35) {
      riskLabel = "Higher Risk";
      riskText = "Your debt load may limit comfortable buying capacity";
      riskBg = "#FDEEEE";
      riskColor = "#D32F2F";
    }

    return {
      monthlyIncome,
      debtToIncome,
      recommendedBudget,
      maximumBudget,
      allocationData,
      budgetChart,
      riskLabel,
      riskText,
      riskBg,
      riskColor,
    };
  }, [annualIncome, monthlyDebts, downPayment, interestRate]);

  async function handleSaveResults() {
    try {
      setSaving(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        alert(userError.message);
        return;
      }

      if (!user) {
        alert("Vous devez vous connecter pour sauvegarder ce calcul.");
        return;
      }

      const inputData = {
        annualIncome,
        monthlyDebts,
        downPayment,
        interestRate,
      };

      const resultData = {
        monthlyIncome: Math.round(results.monthlyIncome),
        debtToIncome: Number(results.debtToIncome.toFixed(1)),
        recommendedBudget: Math.round(results.recommendedBudget),
        maximumBudget: Math.round(results.maximumBudget),
        riskLabel: results.riskLabel,
        riskText: results.riskText,
      };

      const { error } = await supabase.from("tool_results").insert({
        user_id: user.id,
        tool_type: "affordability_calculator",
        title: "Affordability Calculator Result",
        input_data: inputData,
        result_data: resultData,
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Résultats sauvegardés avec succès.");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde :", error);
      alert("Une erreur est survenue lors de la sauvegarde.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA]">
        <section className="px-[140px] py-[56px]">
          <div className="mx-auto max-w-[1680px]">
            {/* HERO */}
            <div className="mb-[34px] flex items-center gap-[14px]">
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#2E7D32] text-white">
                <DollarSign size={24} strokeWidth={2.2} />
              </div>

              <div>
                <h1 className="text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340]">
                  Affordability Calculator
                </h1>
                <p className="mt-[6px] text-[18px] text-[#4B5563]">
                  Discover your true buying power based on your finances
                </p>
              </div>
            </div>

            {/* LAYOUT */}
            <div className="grid gap-[24px] lg:grid-cols-[470px_1fr]">
              {/* LEFT */}
              <div>
                <div className="sticky top-[105px] rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                  <h2 className="mb-[26px] text-[22px] font-semibold text-[#0F2340]">
                    Your Finances
                  </h2>

                  <div className="space-y-[22px]">
                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Annual Gross Income
                      </label>
                      <div className="mb-[8px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          value={annualIncome}
                          onChange={(e) => setAnnualIncome(Number(e.target.value))}
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[13px] text-[17px] font-semibold outline-none focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/10"
                        />
                        <span className="text-[17px] font-medium text-[#6B7280]">
                          €
                        </span>
                      </div>
                      <p className="text-[14px] text-[#6B7280]">
                        Monthly: {formatMonthly(results.monthlyIncome)}
                      </p>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Monthly Debt Payments
                      </label>
                      <div className="mb-[8px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          value={monthlyDebts}
                          onChange={(e) => setMonthlyDebts(Number(e.target.value))}
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[13px] text-[17px] font-semibold outline-none focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/10"
                        />
                        <span className="text-[17px] font-medium text-[#6B7280]">
                          €
                        </span>
                      </div>
                      <p className="text-[14px] text-[#6B7280]">
                        Car loans, credit cards, student loans, etc.
                      </p>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Available Down Payment
                      </label>
                      <div className="mb-[8px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          value={downPayment}
                          onChange={(e) => setDownPayment(Number(e.target.value))}
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[13px] text-[17px] font-semibold outline-none focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/10"
                        />
                        <span className="text-[17px] font-medium text-[#6B7280]">
                          €
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Expected Interest Rate (%)
                      </label>
                      <div className="mb-[8px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          step="0.1"
                          value={interestRate}
                          onChange={(e) => setInterestRate(Number(e.target.value))}
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[13px] text-[17px] font-semibold outline-none focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/10"
                        />
                        <span className="text-[17px] font-medium text-[#6B7280]">
                          %
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleSaveResults}
                    disabled={saving}
                    className="mt-[26px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#2E7D32] px-[20px] py-[14px] text-[17px] font-semibold text-white transition hover:bg-[#256A29] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Results"}
                  </button>
                </div>
              </div>

              {/* RIGHT */}
              <div className="space-y-[24px]">
                {/* TOP GREEN SUMMARY */}
                <div className="rounded-[22px] bg-[#2E7D32] px-[40px] py-[34px] text-white">
                  <div className="grid gap-[30px] md:grid-cols-2">
                    <div>
                      <p className="mb-[10px] text-[16px] text-white/85">
                        Recommended Budget
                      </p>
                      <h2 className="text-[52px] font-bold tracking-[-0.03em]">
                        {formatEuro(results.recommendedBudget)}
                      </h2>
                      <div className="mt-[14px] flex items-center gap-2 text-[15px] text-white/95">
                        <CircleCheck size={16} />
                        Safe & Comfortable
                      </div>
                    </div>

                    <div>
                      <p className="mb-[10px] text-[16px] text-white/85">
                        Maximum Budget
                      </p>
                      <h2 className="text-[52px] font-bold tracking-[-0.03em]">
                        {formatEuro(results.maximumBudget)}
                      </h2>
                      <div className="mt-[14px] flex items-center gap-2 text-[15px] text-white/95">
                        <TriangleAlert size={16} />
                        Tight but possible
                      </div>
                    </div>
                  </div>
                </div>

                {/* FINANCIAL HEALTH */}
                <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                  <h3 className="mb-[26px] text-[24px] font-semibold text-[#0F2340]">
                    Financial Health Check
                  </h3>

                  <div className="grid gap-[26px] md:grid-cols-[1.05fr_0.95fr]">
                    <div>
                      <div className="mb-[14px] flex items-center justify-between">
                        <span className="text-[16px] text-[#374151]">
                          Debt-to-Income Ratio
                        </span>
                        <span className="text-[16px] font-semibold text-[#2E7D32]">
                          {results.debtToIncome.toFixed(1)}%
                        </span>
                      </div>

                      <div className="h-[10px] overflow-hidden rounded-full bg-[#E5E7EB]">
                        <div
                          className="h-full rounded-full bg-[#2E7D32]"
                          style={{ width: `${Math.min(results.debtToIncome, 100)}%` }}
                        />
                      </div>

                      <div
                        className="mt-[16px] rounded-[16px] px-[20px] py-[18px]"
                        style={{ backgroundColor: results.riskBg }}
                      >
                        <h4
                          className="mb-[6px] text-[17px] font-semibold"
                          style={{ color: results.riskColor }}
                        >
                          {results.riskLabel}
                        </h4>
                        <p className="text-[15px] text-[#4B5563]">
                          {results.riskText}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-[12px] text-[16px] text-[#374151]">
                        Monthly Budget Allocation
                      </h4>

                      <div className="h-[230px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={results.allocationData}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={70}
                              outerRadius={95}
                              stroke="#ffffff"
                              strokeWidth={3}
                            >
                              {results.allocationData.map((entry, index) => (
                                <Cell key={index} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BUDGET RANGE */}
                <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                  <h3 className="mb-[26px] text-[24px] font-semibold text-[#0F2340]">
                    Your Property Budget Range
                  </h3>

                  <div className="h-[280px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={results.budgetChart}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="name" />
                        <YAxis
                          tickFormatter={(value) => `€${Math.round(Number(value) / 1000)}k`}
                        />
                        <Tooltip formatter={(value) => formatEuro(Number(value))} />
                        <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                          {results.budgetChart.map((entry, index) => (
                            <Cell key={index} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-[22px] grid gap-[18px] md:grid-cols-2">
                    <div className="rounded-[16px] bg-[#EEF6EF] px-[20px] py-[18px]">
                      <div className="mb-[8px] flex items-center gap-2 text-[16px] font-semibold text-[#2E7D32]">
                        <Heart size={16} fill="#2E7D32" />
                        We Recommend
                      </div>
                      <p className="text-[15px] leading-[1.55] text-[#4B5563]">
                        Stay around {formatEuro(results.recommendedBudget)} for
                        comfortable living with savings buffer.
                      </p>
                    </div>

                    <div className="rounded-[16px] bg-[#FFF7E8] px-[20px] py-[18px]">
                      <div className="mb-[8px] flex items-center gap-2 text-[16px] font-semibold text-[#F5A623]">
                        <TriangleAlert size={16} />
                        Maximum Budget
                      </div>
                      <p className="text-[15px] leading-[1.55] text-[#4B5563]">
                        {formatEuro(results.maximumBudget)} is your absolute
                        maximum. Little room for surprises.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="rounded-[22px] bg-[#10284d] px-[30px] py-[26px] text-white">
                  <div className="flex flex-col items-start justify-between gap-[18px] md:flex-row md:items-center">
                    <div>
                      <h3 className="mb-[8px] text-[26px] font-bold tracking-[-0.02em]">
                        Ready to explore properties?
                      </h3>
                      <p className="max-w-[760px] text-[16px] text-white/90">
                        Use our neighborhood finder to discover areas within your
                        budget, or get pre-approved with a mortgage broker.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-[16px]">
                      <button className="rounded-[14px] bg-white px-[28px] py-[14px] text-[16px] font-semibold text-[#10284d] transition hover:bg-[#F3F4F6]">
                        Find Neighborhoods
                      </button>

                      <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-[24px] py-[14px] text-[16px] font-semibold text-white transition hover:bg-[#D9AF2C]">
                        Find Mortgage Broker
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}