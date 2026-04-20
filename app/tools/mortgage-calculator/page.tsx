"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
import {
  Calculator,
  TrendingUp,
  PiggyBank,
  Save,
  ArrowRight,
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
  Legend,
} from "recharts";

function formatEuro(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  years: number
) {
  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;

  if (monthlyRate === 0) return principal / numberOfPayments;

  return (
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
  );
}

export default function MortgageCalculatorPage() {
  const searchParams = useSearchParams();
  const priceFromUrl = searchParams.get("price");

  const [propertyPrice, setPropertyPrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [interestRate, setInterestRate] = useState(3.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!priceFromUrl) return;

    const parsed = Number(priceFromUrl);

    if (!isNaN(parsed) && parsed > 0) {
      setPropertyPrice(parsed);
      setDownPayment(Math.round(parsed * 0.2));
    }
  }, [priceFromUrl]);

  const results = useMemo(() => {
    const loanAmount = Math.max(propertyPrice - downPayment, 0);
    const monthlyPayment = calculateMonthlyPayment(
      loanAmount,
      interestRate,
      loanTerm
    );
    const totalPayment = monthlyPayment * loanTerm * 12;
    const totalInterest = totalPayment - loanAmount;

    const downPaymentPercent =
      propertyPrice > 0 ? (downPayment / propertyPrice) * 100 : 0;

    const pieData = [
      {
        name: "Principal",
        value: loanAmount,
        color: "#1B365D",
      },
      {
        name: "Interest",
        value: totalInterest,
        color: "#C9A227",
      },
    ];

    const barData = Array.from({ length: 5 }, (_, index) => {
      const year = index + 1;
      const principalPart = loanAmount * (0.18 + index * 0.01);
      const interestPart = totalInterest / 5 - index * 400;

      return {
        year: `Year ${year}`,
        principal: Math.round(principalPart),
        interest: Math.round(Math.max(interestPart, 0)),
      };
    });

    return {
      loanAmount,
      monthlyPayment,
      totalPayment,
      totalInterest,
      downPaymentPercent,
      pieData,
      barData,
    };
  }, [propertyPrice, downPayment, interestRate, loanTerm]);

  const handleSave = async () => {
    setSaving(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        alert("Please login first.");
        setSaving(false);
        return;
      }

      const { error } = await supabase.from("mortgage_calculations").insert({
        user_id: user.id,
        property_price: propertyPrice,
        down_payment: downPayment,
        interest_rate: interestRate,
        loan_term: loanTerm,
        monthly_payment: results.monthlyPayment,
        total_payment: results.totalPayment,
        total_interest: results.totalInterest,
      });

      setSaving(false);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Calculation saved successfully.");
    } catch (error) {
      setSaving(false);
      alert(error instanceof Error ? error.message : "Save failed.");
    }
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA]">
        <section className="px-[140px] py-[56px]">
          <div className="mx-auto max-w-[1680px]">
            <div className="mb-[36px] flex items-center gap-[16px]">
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#1B365D] text-white">
                <Calculator size={24} strokeWidth={2.2} />
              </div>

              <div>
                <h1 className="text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340]">
                  Mortgage Calculator
                </h1>
                <p className="mt-[6px] text-[18px] text-[#4B5563]">
                  Calculate your monthly payments and see the full breakdown
                </p>
              </div>
            </div>

            <div className="grid gap-[28px] lg:grid-cols-[470px_1fr]">
              <div>
                <div className="sticky top-[105px] rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                  <h2 className="mb-[28px] text-[22px] font-semibold text-[#0F2340]">
                    Loan Details
                  </h2>

                  <div className="space-y-[26px]">
                    <div>
                      <label className="mb-[10px] block text-[16px] font-medium text-[#374151]">
                        Property Price
                      </label>
                      <div className="mb-[12px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          value={propertyPrice}
                          onChange={(e) =>
                            setPropertyPrice(Number(e.target.value))
                          }
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[14px] text-[18px] font-semibold outline-none focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                        />
                        <span className="text-[18px] font-medium text-[#6B7280]">
                          €
                        </span>
                      </div>
                      <input
                        type="range"
                        min={50000}
                        max={2000000}
                        step={10000}
                        value={propertyPrice}
                        onChange={(e) =>
                          setPropertyPrice(Number(e.target.value))
                        }
                        className="h-[10px] w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB]
                        [&::-webkit-slider-thumb]:h-[22px]
                        [&::-webkit-slider-thumb]:w-[22px]
                        [&::-webkit-slider-thumb]:appearance-none
                        [&::-webkit-slider-thumb]:rounded-full
                        [&::-webkit-slider-thumb]:bg-[#1B365D]
                        [&::-webkit-slider-thumb]:border-0"
                      />
                    </div>

                    <div>
                      <label className="mb-[10px] block text-[16px] font-medium text-[#374151]">
                        Down Payment
                      </label>
                      <div className="mb-[12px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          value={downPayment}
                          onChange={(e) =>
                            setDownPayment(Number(e.target.value))
                          }
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[14px] text-[18px] font-semibold outline-none focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                        />
                        <span className="text-[18px] font-medium text-[#6B7280]">
                          €
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={propertyPrice}
                        step={5000}
                        value={downPayment}
                        onChange={(e) =>
                          setDownPayment(Number(e.target.value))
                        }
                        className="h-[10px] w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB]
                        [&::-webkit-slider-thumb]:h-[22px]
                        [&::-webkit-slider-thumb]:w-[22px]
                        [&::-webkit-slider-thumb]:appearance-none
                        [&::-webkit-slider-thumb]:rounded-full
                        [&::-webkit-slider-thumb]:bg-[#1B365D]
                        [&::-webkit-slider-thumb]:border-0"
                      />
                      <p className="mt-[10px] text-[14px] text-[#6B7280]">
                        {results.downPaymentPercent.toFixed(1)}% of property
                        price
                      </p>
                    </div>

                    <div>
                      <label className="mb-[10px] block text-[16px] font-medium text-[#374151]">
                        Interest Rate (%)
                      </label>
                      <div className="mb-[12px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          step="0.1"
                          value={interestRate}
                          onChange={(e) =>
                            setInterestRate(Number(e.target.value))
                          }
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[14px] text-[18px] font-semibold outline-none focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                        />
                        <span className="text-[18px] font-medium text-[#6B7280]">
                          %
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0.5}
                        max={10}
                        step={0.1}
                        value={interestRate}
                        onChange={(e) =>
                          setInterestRate(Number(e.target.value))
                        }
                        className="h-[10px] w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB]
                        [&::-webkit-slider-thumb]:h-[22px]
                        [&::-webkit-slider-thumb]:w-[22px]
                        [&::-webkit-slider-thumb]:appearance-none
                        [&::-webkit-slider-thumb]:rounded-full
                        [&::-webkit-slider-thumb]:bg-[#1B365D]
                        [&::-webkit-slider-thumb]:border-0"
                      />
                    </div>

                    <div>
                      <label className="mb-[10px] block text-[16px] font-medium text-[#374151]">
                        Loan Term (Years)
                      </label>
                      <div className="mb-[12px] flex items-center gap-[12px]">
                        <input
                          type="number"
                          value={loanTerm}
                          onChange={(e) => setLoanTerm(Number(e.target.value))}
                          className="w-full rounded-[14px] border border-[#D1D5DB] px-[16px] py-[14px] text-[18px] font-semibold outline-none focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                        />
                        <span className="text-[18px] font-medium text-[#6B7280]">
                          yrs
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={40}
                        step={1}
                        value={loanTerm}
                        onChange={(e) => setLoanTerm(Number(e.target.value))}
                        className="h-[10px] w-full cursor-pointer appearance-none rounded-full bg-[#E5E7EB]
                        [&::-webkit-slider-thumb]:h-[22px]
                        [&::-webkit-slider-thumb]:w-[22px]
                        [&::-webkit-slider-thumb]:appearance-none
                        [&::-webkit-slider-thumb]:rounded-full
                        [&::-webkit-slider-thumb]:bg-[#1B365D]
                        [&::-webkit-slider-thumb]:border-0"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="mt-[34px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#C9A227] px-[20px] py-[14px] text-[17px] font-semibold text-white transition hover:bg-[#D9AF2C] disabled:opacity-60"
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Calculation"}
                  </button>

                  <p className="mt-[16px] text-center text-[14px] text-[#6B7280]">
                    Sign up to save and compare calculations
                  </p>
                </div>
              </div>

              <div className="space-y-[24px]">
                <div className="grid gap-[20px] md:grid-cols-3">
                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                    <div className="mb-[16px] flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#1B365D] text-white">
                      <Calculator size={20} />
                    </div>
                    <div className="mb-[8px] text-[15px] text-[#4B5563]">
                      Monthly Payment
                    </div>
                    <div className="text-[32px] font-bold tracking-[-0.03em] text-[#0F2340]">
                      {formatEuro(Math.round(results.monthlyPayment))}
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                    <div className="mb-[16px] flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#C9A227] text-white">
                      <TrendingUp size={20} />
                    </div>
                    <div className="mb-[8px] text-[15px] text-[#4B5563]">
                      Total Interest
                    </div>
                    <div className="text-[32px] font-bold tracking-[-0.03em] text-[#0F2340]">
                      {formatEuro(Math.round(results.totalInterest))}
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                    <div className="mb-[16px] flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#2E7D32] text-white">
                      <PiggyBank size={20} />
                    </div>
                    <div className="mb-[8px] text-[15px] text-[#4B5563]">
                      Total Payment
                    </div>
                    <div className="text-[32px] font-bold tracking-[-0.03em] text-[#0F2340]">
                      {formatEuro(Math.round(results.totalPayment))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                  <h3 className="mb-[26px] text-[24px] font-semibold text-[#0F2340]">
                    Payment Breakdown
                  </h3>

                  <div className="grid gap-[24px] md:grid-cols-[1.1fr_0.9fr]">
                    <div className="h-[320px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={results.pieData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={0}
                            outerRadius={96}
                            stroke="#ffffff"
                            strokeWidth={2}
                          >
                            {results.pieData.map((entry, index) => (
                              <Cell key={index} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(value) => formatEuro(Number(value))}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="flex flex-col justify-center gap-[18px]">
                      <div className="flex items-center justify-between rounded-[16px] bg-[#F3F4F6] px-[20px] py-[18px]">
                        <span className="text-[16px] text-[#374151]">
                          Loan Amount
                        </span>
                        <span className="text-[18px] font-semibold text-[#0F2340]">
                          {formatEuro(Math.round(results.loanAmount))}
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-[16px] bg-[#F7F3E8] px-[20px] py-[18px]">
                        <span className="text-[16px] text-[#374151]">
                          Total Interest
                        </span>
                        <span className="text-[18px] font-semibold text-[#C9A227]">
                          {formatEuro(Math.round(results.totalInterest))}
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-[16px] bg-[#EEF6EF] px-[20px] py-[18px]">
                        <span className="text-[16px] text-[#374151]">
                          Total Payment
                        </span>
                        <span className="text-[18px] font-semibold text-[#2E7D32]">
                          {formatEuro(Math.round(results.totalPayment))}
                        </span>
                      </div>

                      <div className="mt-[8px] flex items-center gap-[28px] text-[15px]">
                        <div className="flex items-center gap-2">
                          <span className="h-[12px] w-[12px] rounded-full bg-[#1B365D]" />
                          Principal{" "}
                          {results.totalPayment > 0
                            ? Math.round(
                                (results.loanAmount / results.totalPayment) * 100
                              )
                            : 0}
                          %
                        </div>
                        <div className="flex items-center gap-2 text-[#C9A227]">
                          <span className="h-[12px] w-[12px] rounded-full bg-[#C9A227]" />
                          Interest{" "}
                          {results.totalPayment > 0
                            ? Math.round(
                                (results.totalInterest / results.totalPayment) *
                                  100
                              )
                            : 0}
                          %
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[28px]">
                  <h3 className="mb-[26px] text-[24px] font-semibold text-[#0F2340]">
                    Amortization Schedule (First 5 Years)
                  </h3>

                  <div className="h-[340px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={results.barData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip formatter={(value) => formatEuro(Number(value))} />
                        <Legend />
                        <Bar
                          dataKey="principal"
                          stackId="a"
                          fill="#1B365D"
                          name="Principal"
                        />
                        <Bar
                          dataKey="interest"
                          stackId="a"
                          fill="#C9A227"
                          name="Interest"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-[22px] bg-[#10284d] px-[34px] py-[28px] text-white">
                  <div className="flex flex-col items-start justify-between gap-[20px] md:flex-row md:items-center">
                    <div>
                      <h3 className="mb-[8px] text-[28px] font-bold tracking-[-0.02em]">
                        Ready to get pre-approved?
                      </h3>
                      <p className="text-[17px] text-white/90">
                        Connect with verified mortgage brokers who specialize in
                        foreign buyers.
                      </p>
                    </div>

                    <Link
                      href="/find-professionals/mortgage-brokers"
                      className="inline-flex items-center gap-2 rounded-[16px] bg-[#C9A227] px-[26px] py-[14px] text-[16px] font-semibold text-white transition hover:bg-[#D9AF2C]"
                    >
                      Find Brokers
                      <ArrowRight size={16} />
                    </Link>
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