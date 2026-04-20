"use client";

import { useMemo, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import {
  CheckCircle,
  Save,
  Home,
  MapPin,
  TrendingUp,
  ArrowRight,
  BadgeEuro,
  BarChart3,
} from "lucide-react";

function formatEuro(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function PropertyValuationPage() {
  const [city, setCity] = useState("Lisbon");
  const [propertyType, setPropertyType] = useState("Apartment");
  const [area, setArea] = useState(95);
  const [bedrooms, setBedrooms] = useState(2);
  const [bathrooms, setBathrooms] = useState(2);
  const [condition, setCondition] = useState("Good");
  const [saving, setSaving] = useState(false);

  const results = useMemo(() => {
    const cityBasePrice: Record<string, number> = {
      Lisbon: 5400,
      Cascais: 5000,
      Porto: 3700,
      Sintra: 3300,
      Algarve: 4700,
    };

    const propertyMultiplier: Record<string, number> = {
      Apartment: 1,
      House: 0.94,
      Villa: 1.22,
      Penthouse: 1.35,
    };

    const conditionMultiplier: Record<string, number> = {
      Fair: 0.88,
      Good: 1,
      Excellent: 1.12,
      Luxury: 1.28,
    };

    const bedroomBonus = bedrooms * 12000;
    const bathroomBonus = bathrooms * 8000;

    const basePerSqm = cityBasePrice[city] || 4000;
    const adjustedPerSqm =
      basePerSqm *
      (propertyMultiplier[propertyType] || 1) *
      (conditionMultiplier[condition] || 1);

    const estimatedValue = adjustedPerSqm * area + bedroomBonus + bathroomBonus;
    const marketAverage = basePerSqm * area;
    const valueDifference = estimatedValue - marketAverage;
    const valueDifferencePercent =
      marketAverage > 0 ? (valueDifference / marketAverage) * 100 : 0;

    const lowEstimate = estimatedValue * 0.94;
    const highEstimate = estimatedValue * 1.06;

    let valuationLabel = "Well Aligned";
    let valuationColor = "#2E7D32";
    let valuationBg = "#EEF6EF";
    let valuationText = "This property is aligned with the local market average.";

    if (valueDifferencePercent > 8) {
      valuationLabel = "Above Market";
      valuationColor = "#C98A10";
      valuationBg = "#FFF7E8";
      valuationText =
        "This property appears to be valued above the average market benchmark.";
    }

    if (valueDifferencePercent < -8) {
      valuationLabel = "Below Market";
      valuationColor = "#1976D2";
      valuationBg = "#EEF4FB";
      valuationText =
        "This property appears to be priced below the market benchmark.";
    }

    return {
      basePerSqm,
      adjustedPerSqm,
      estimatedValue,
      marketAverage,
      valueDifference,
      valueDifferencePercent,
      lowEstimate,
      highEstimate,
      valuationLabel,
      valuationColor,
      valuationBg,
      valuationText,
    };
  }, [city, propertyType, area, bedrooms, bathrooms, condition]);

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
        city,
        propertyType,
        area,
        bedrooms,
        bathrooms,
        condition,
      };

      const resultData = {
        basePerSqm: Math.round(results.basePerSqm),
        adjustedPerSqm: Math.round(results.adjustedPerSqm),
        estimatedValue: Math.round(results.estimatedValue),
        marketAverage: Math.round(results.marketAverage),
        valueDifference: Math.round(results.valueDifference),
        valueDifferencePercent: Number(
          results.valueDifferencePercent.toFixed(1)
        ),
        lowEstimate: Math.round(results.lowEstimate),
        highEstimate: Math.round(results.highEstimate),
        valuationLabel: results.valuationLabel,
        valuationText: results.valuationText,
      };

      const { error } = await supabase.from("tool_results").insert({
        user_id: user.id,
        tool_type: "property_valuation",
        title: `Property Valuation - ${city} ${propertyType}`,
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
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[15px] bg-[#6A1B9A] text-white">
                <CheckCircle size={22} strokeWidth={2.2} />
              </div>

              <div>
                <h1 className="text-[42px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340]">
                  Property Valuation
                </h1>

                <p className="mt-[6px] text-[17px] text-[#4B5563]">
                  Get instant property valuations based on market data
                </p>
              </div>
            </div>

            {/* MAIN LAYOUT */}
            <div className="grid gap-[24px] lg:grid-cols-[450px_1fr]">
              {/* LEFT PANEL */}
              <div>
                <div className="sticky top-[105px] rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <h2 className="mb-[26px] text-[22px] font-semibold text-[#0F2340]">
                    Property Information
                  </h2>

                  <div className="space-y-[20px]">
                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        City
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#6A1B9A] focus:ring-4 focus:ring-[#6A1B9A]/10"
                      >
                        <option>Lisbon</option>
                        <option>Cascais</option>
                        <option>Porto</option>
                        <option>Sintra</option>
                        <option>Algarve</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Property Type
                      </label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#6A1B9A] focus:ring-4 focus:ring-[#6A1B9A]/10"
                      >
                        <option>Apartment</option>
                        <option>House</option>
                        <option>Villa</option>
                        <option>Penthouse</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Area (m²)
                      </label>
                      <input
                        type="number"
                        value={area}
                        onChange={(e) => setArea(Number(e.target.value))}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] px-[16px] text-[16px] font-semibold outline-none focus:border-[#6A1B9A] focus:ring-4 focus:ring-[#6A1B9A]/10"
                      />
                    </div>

                    <div className="grid gap-[16px] md:grid-cols-2">
                      <div>
                        <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                          Bedrooms
                        </label>
                        <input
                          type="number"
                          value={bedrooms}
                          onChange={(e) => setBedrooms(Number(e.target.value))}
                          className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] px-[16px] text-[16px] font-semibold outline-none focus:border-[#6A1B9A] focus:ring-4 focus:ring-[#6A1B9A]/10"
                        />
                      </div>

                      <div>
                        <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                          Bathrooms
                        </label>
                        <input
                          type="number"
                          value={bathrooms}
                          onChange={(e) => setBathrooms(Number(e.target.value))}
                          className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] px-[16px] text-[16px] font-semibold outline-none focus:border-[#6A1B9A] focus:ring-4 focus:ring-[#6A1B9A]/10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Condition
                      </label>
                      <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#6A1B9A] focus:ring-4 focus:ring-[#6A1B9A]/10"
                      >
                        <option>Fair</option>
                        <option>Good</option>
                        <option>Excellent</option>
                        <option>Luxury</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleSaveResult}
                    disabled={saving}
                    className="mt-[28px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#6A1B9A] px-[20px] py-[14px] text-[17px] font-semibold text-white transition hover:bg-[#58157F] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Result"}
                  </button>
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div className="space-y-[24px]">
                {/* TOP RESULT */}
                <div className="rounded-[22px] bg-[#6A1B9A] px-[34px] py-[30px] text-white">
                  <p className="mb-[10px] text-[16px] text-white/85">
                    Estimated Property Value
                  </p>

                  <h2 className="text-[52px] font-bold tracking-[-0.03em]">
                    {formatEuro(results.estimatedValue)}
                  </h2>

                  <p className="mt-[10px] text-[16px] text-white/90">
                    Calculated from city benchmark, property type, area and condition
                  </p>
                </div>

                {/* STATS */}
                <div className="grid gap-[20px] md:grid-cols-3">
                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#F4ECFA] text-[#6A1B9A]">
                      <BadgeEuro size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Value per m²
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {formatEuro(results.adjustedPerSqm)}
                    </h3>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#EEF4FB] text-[#1976D2]">
                      <BarChart3 size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Market Average
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {formatEuro(results.marketAverage)}
                    </h3>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#EEF6EF] text-[#2E7D32]">
                      <TrendingUp size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Difference
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {results.valueDifferencePercent >= 0 ? "+" : ""}
                      {results.valueDifferencePercent.toFixed(1)}%
                    </h3>
                  </div>
                </div>

                {/* VALUATION SUMMARY */}
                <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <h2 className="mb-[24px] text-[24px] font-semibold text-[#0F2340]">
                    Valuation Summary
                  </h2>

                  <div
                    className="mb-[20px] rounded-[16px] px-[22px] py-[18px]"
                    style={{ backgroundColor: results.valuationBg }}
                  >
                    <h3
                      className="mb-[6px] text-[18px] font-semibold"
                      style={{ color: results.valuationColor }}
                    >
                      {results.valuationLabel}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                      {results.valuationText}
                    </p>
                  </div>

                  <div className="grid gap-[18px] md:grid-cols-2">
                    <div className="rounded-[16px] bg-[#F8FAFC] px-[22px] py-[20px]">
                      <p className="mb-[6px] text-[15px] text-[#4B5563]">
                        Low Estimate
                      </p>
                      <h3 className="text-[28px] font-bold text-[#0F2340]">
                        {formatEuro(results.lowEstimate)}
                      </h3>
                    </div>

                    <div className="rounded-[16px] bg-[#F8FAFC] px-[22px] py-[20px]">
                      <p className="mb-[6px] text-[15px] text-[#4B5563]">
                        High Estimate
                      </p>
                      <h3 className="text-[28px] font-bold text-[#0F2340]">
                        {formatEuro(results.highEstimate)}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* PROPERTY SNAPSHOT */}
                <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#F4ECFA] text-[#6A1B9A]">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <h3 className="mb-[6px] text-[20px] font-semibold text-[#0F2340]">
                        Selected Market: {city}
                      </h3>
                      <p className="text-[16px] leading-[1.6] text-[#4B5563]">
                        This valuation reflects the local benchmark in {city}, adjusted by property type, area, condition and room configuration.
                      </p>
                    </div>
                  </div>

                  <div className="mt-[22px] grid gap-[16px] md:grid-cols-3">
                    <div className="rounded-[16px] bg-[#F8FAFC] px-[18px] py-[16px]">
                      <div className="mb-[6px] flex items-center gap-2 text-[15px] text-[#4B5563]">
                        <Home size={16} />
                        Property Type
                      </div>
                      <p className="text-[17px] font-semibold text-[#0F2340]">
                        {propertyType}
                      </p>
                    </div>

                    <div className="rounded-[16px] bg-[#F8FAFC] px-[18px] py-[16px]">
                      <div className="mb-[6px] text-[15px] text-[#4B5563]">
                        Area
                      </div>
                      <p className="text-[17px] font-semibold text-[#0F2340]">
                        {area} m²
                      </p>
                    </div>

                    <div className="rounded-[16px] bg-[#F8FAFC] px-[18px] py-[16px]">
                      <div className="mb-[6px] text-[15px] text-[#4B5563]">
                        Condition
                      </div>
                      <p className="text-[17px] font-semibold text-[#0F2340]">
                        {condition}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="rounded-[22px] bg-[#10284d] px-[30px] py-[26px] text-white">
                  <div className="flex flex-col items-start justify-between gap-[18px] md:flex-row md:items-center">
                    <div>
                      <h3 className="mb-[8px] text-[26px] font-bold tracking-[-0.02em]">
                        Want a professional opinion?
                      </h3>
                      <p className="max-w-[760px] text-[16px] text-white/90">
                        Compare this valuation with listings in the area or connect with a verified real estate professional.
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