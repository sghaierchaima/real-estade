"use client";

import { useMemo, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import {
  Shield,
  Save,
  Receipt,
  Landmark,
  FileText,
  ArrowRight,
  CircleAlert,
} from "lucide-react";

function formatEuro(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function TrueCostCalculatorPage() {
  const [propertyPrice, setPropertyPrice] = useState(350000);
  const [propertyType, setPropertyType] = useState("resale");
  const [financeMethod, setFinanceMethod] = useState("mortgage");
  const [saving, setSaving] = useState(false);

  const results = useMemo(() => {
    let imtRate = 0.06;

    if (propertyPrice <= 100000) imtRate = 0.01;
    else if (propertyPrice <= 250000) imtRate = 0.03;
    else if (propertyPrice <= 500000) imtRate = 0.06;
    else imtRate = 0.075;

    const imtTax = propertyPrice * imtRate;
    const stampDuty = propertyPrice * 0.008;
    const notaryFees = propertyPrice * 0.012;
    const legalFees = propertyPrice * 0.01;
    const registrationFees = 850;
    const mortgageFees = financeMethod === "mortgage" ? propertyPrice * 0.01 : 0;
    const renovationBuffer = propertyType === "resale" ? propertyPrice * 0.015 : 0;

    const additionalCosts =
      imtTax +
      stampDuty +
      notaryFees +
      legalFees +
      registrationFees +
      mortgageFees +
      renovationBuffer;

    const totalCost = propertyPrice + additionalCosts;
    const additionalPercent =
      propertyPrice > 0 ? (additionalCosts / propertyPrice) * 100 : 0;

    return {
      imtTax,
      stampDuty,
      notaryFees,
      legalFees,
      registrationFees,
      mortgageFees,
      renovationBuffer,
      additionalCosts,
      totalCost,
      additionalPercent,
    };
  }, [propertyPrice, propertyType, financeMethod]);

  async function handleSaveResult() {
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
        alert("Vous devez vous connecter pour sauvegarder ce résultat.");
        return;
      }

      const inputData = {
        propertyPrice,
        propertyType,
        financeMethod,
      };

      const resultData = {
        imtTax: Math.round(results.imtTax),
        stampDuty: Math.round(results.stampDuty),
        notaryFees: Math.round(results.notaryFees),
        legalFees: Math.round(results.legalFees),
        registrationFees: Math.round(results.registrationFees),
        mortgageFees: Math.round(results.mortgageFees),
        renovationBuffer: Math.round(results.renovationBuffer),
        additionalCosts: Math.round(results.additionalCosts),
        totalCost: Math.round(results.totalCost),
        additionalPercent: Number(results.additionalPercent.toFixed(1)),
      };

      const { error } = await supabase.from("tool_results").insert({
        user_id: user.id,
        tool_type: "true_cost_calculator",
        title: `True Cost Calculator - ${propertyType}`,
        input_data: inputData,
        result_data: resultData,
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Résultat sauvegardé avec succès.");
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

      <main className="min-h-screen bg-[#F8F9FA]">
        <section className="px-[140px] py-[56px]">
          <div className="mx-auto max-w-[1680px]">
            {/* HERO */}
            <div className="mb-[34px] flex items-center gap-[14px]">
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[15px] bg-[#D32F2F] text-white">
                <Shield size={22} strokeWidth={2.2} />
              </div>

              <div>
                <h1 className="text-[42px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340]">
                  True Cost Calculator
                </h1>

                <p className="mt-[6px] text-[17px] text-[#4B5563]">
                  Calculate all costs: taxes, fees, and hidden expenses
                </p>
              </div>
            </div>

            {/* MAIN LAYOUT */}
            <div className="grid gap-[24px] lg:grid-cols-[450px_1fr]">
              {/* LEFT PANEL */}
              <div>
                <div className="sticky top-[105px] rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <h2 className="mb-[26px] text-[22px] font-semibold text-[#0F2340]">
                    Purchase Details
                  </h2>

                  <div className="space-y-[20px]">
                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Property Price
                      </label>
                      <div className="flex items-center gap-[12px]">
                        <input
                          type="number"
                          value={propertyPrice}
                          onChange={(e) => setPropertyPrice(Number(e.target.value))}
                          className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] px-[16px] text-[16px] font-semibold outline-none focus:border-[#D32F2F] focus:ring-4 focus:ring-[#D32F2F]/10"
                        />
                        <span className="text-[17px] font-medium text-[#6B7280]">€</span>
                      </div>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Property Type
                      </label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#D32F2F] focus:ring-4 focus:ring-[#D32F2F]/10"
                      >
                        <option value="resale">Resale Property</option>
                        <option value="new">New Build</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Financing Method
                      </label>
                      <select
                        value={financeMethod}
                        onChange={(e) => setFinanceMethod(e.target.value)}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#D32F2F] focus:ring-4 focus:ring-[#D32F2F]/10"
                      >
                        <option value="mortgage">Mortgage</option>
                        <option value="cash">Cash Purchase</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleSaveResult}
                    disabled={saving}
                    className="mt-[28px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#D32F2F] px-[20px] py-[14px] text-[17px] font-semibold text-white transition hover:bg-[#B71C1C] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Result"}
                  </button>
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div className="space-y-[24px]">
                {/* TOP RESULT */}
                <div className="rounded-[22px] bg-[#D32F2F] px-[34px] py-[30px] text-white">
                  <p className="mb-[10px] text-[16px] text-white/85">
                    Total Estimated Cost
                  </p>

                  <h2 className="text-[52px] font-bold tracking-[-0.03em]">
                    {formatEuro(results.totalCost)}
                  </h2>

                  <p className="mt-[10px] text-[16px] text-white/90">
                    Including taxes, legal fees, registration and extra charges
                  </p>
                </div>

                {/* STATS */}
                <div className="grid gap-[20px] md:grid-cols-3">
                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#FDEEEE] text-[#D32F2F]">
                      <Receipt size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Additional Costs
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {formatEuro(results.additionalCosts)}
                    </h3>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#FFF7E8] text-[#C98A10]">
                      <Landmark size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      IMT Tax
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {formatEuro(results.imtTax)}
                    </h3>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#EEF4FB] text-[#1976D2]">
                      <FileText size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Extra Cost %
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {results.additionalPercent.toFixed(1)}%
                    </h3>
                  </div>
                </div>

                {/* COST BREAKDOWN */}
                <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <h2 className="mb-[24px] text-[24px] font-semibold text-[#0F2340]">
                    Cost Breakdown
                  </h2>

                  <div className="space-y-[14px]">
                    <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                      <span className="text-[16px] text-[#374151]">Property Price</span>
                      <span className="text-[17px] font-semibold text-[#0F2340]">
                        {formatEuro(propertyPrice)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                      <span className="text-[16px] text-[#374151]">IMT Tax</span>
                      <span className="text-[17px] font-semibold text-[#0F2340]">
                        {formatEuro(results.imtTax)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                      <span className="text-[16px] text-[#374151]">Stamp Duty</span>
                      <span className="text-[17px] font-semibold text-[#0F2340]">
                        {formatEuro(results.stampDuty)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                      <span className="text-[16px] text-[#374151]">Notary Fees</span>
                      <span className="text-[17px] font-semibold text-[#0F2340]">
                        {formatEuro(results.notaryFees)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                      <span className="text-[16px] text-[#374151]">Legal Fees</span>
                      <span className="text-[17px] font-semibold text-[#0F2340]">
                        {formatEuro(results.legalFees)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                      <span className="text-[16px] text-[#374151]">Registration Fees</span>
                      <span className="text-[17px] font-semibold text-[#0F2340]">
                        {formatEuro(results.registrationFees)}
                      </span>
                    </div>

                    {financeMethod === "mortgage" && (
                      <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                        <span className="text-[16px] text-[#374151]">Mortgage Fees</span>
                        <span className="text-[17px] font-semibold text-[#0F2340]">
                          {formatEuro(results.mortgageFees)}
                        </span>
                      </div>
                    )}

                    {propertyType === "resale" && (
                      <div className="flex items-center justify-between rounded-[16px] bg-[#F8FAFC] px-[20px] py-[16px]">
                        <span className="text-[16px] text-[#374151]">Renovation Buffer</span>
                        <span className="text-[17px] font-semibold text-[#0F2340]">
                          {formatEuro(results.renovationBuffer)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* WARNING */}
                <div className="rounded-[22px] border border-[#F3D0D0] bg-[#FFF7F7] px-[24px] py-[22px]">
                  <div className="flex items-start gap-3">
                    <CircleAlert className="mt-0.5 h-[20px] w-[20px] text-[#D32F2F]" />
                    <div>
                      <h3 className="mb-[6px] text-[18px] font-semibold text-[#0F2340]">
                        Important Reminder
                      </h3>
                      <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                        The purchase price is not the full cost. Always plan for taxes,
                        legal fees, registration charges and a safety buffer before buying.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="rounded-[22px] bg-[#10284d] px-[30px] py-[26px] text-white">
                  <div className="flex flex-col items-start justify-between gap-[18px] md:flex-row md:items-center">
                    <div>
                      <h3 className="mb-[8px] text-[26px] font-bold tracking-[-0.02em]">
                        Ready to move forward?
                      </h3>
                      <p className="max-w-[760px] text-[16px] text-white/90">
                        Connect with verified lawyers and mortgage brokers to prepare your property purchase safely.
                      </p>
                    </div>

                    <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-[24px] py-[14px] text-[16px] font-semibold text-white transition hover:bg-[#D9AF2C]">
                      Find Professionals
                      <ArrowRight size={16} />
                    </button>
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