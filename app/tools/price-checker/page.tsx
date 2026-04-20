"use client";

import { useMemo, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import {
  TrendingUp,
  Save,
  MapPin,
  Home,
  ArrowRight,
  BadgeEuro,
} from "lucide-react";

function formatEuro(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function PriceCheckerPage() {
  const [city, setCity] = useState("Lisbon");
  const [propertyType, setPropertyType] = useState("Apartment");
  const [area, setArea] = useState(85);
  const [condition, setCondition] = useState("Good");
  const [saving, setSaving] = useState(false);

  const results = useMemo(() => {
    const cityBasePrice: Record<string, number> = {
      Lisbon: 5200,
      Cascais: 4800,
      Porto: 3600,
      Sintra: 3200,
      Algarve: 4500,
    };

    const propertyMultiplier: Record<string, number> = {
      Apartment: 1,
      House: 0.95,
      Villa: 1.2,
      Penthouse: 1.35,
    };

    const conditionMultiplier: Record<string, number> = {
      Fair: 0.9,
      Good: 1,
      Excellent: 1.12,
      Luxury: 1.28,
    };

    const basePerSqm = cityBasePrice[city] || 4000;
    const adjustedPerSqm =
      basePerSqm *
      (propertyMultiplier[propertyType] || 1) *
      (conditionMultiplier[condition] || 1);

    const estimatedPrice = adjustedPerSqm * area;
    const lowRange = estimatedPrice * 0.93;
    const highRange = estimatedPrice * 1.07;
    const marketGrowth =
      city === "Lisbon"
        ? 8.5
        : city === "Cascais"
        ? 7.2
        : city === "Porto"
        ? 6.8
        : city === "Sintra"
        ? 5.9
        : 9.1;

    return {
      basePerSqm,
      adjustedPerSqm,
      estimatedPrice,
      lowRange,
      highRange,
      marketGrowth,
    };
  }, [city, propertyType, area, condition]);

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
        condition,
      };

      const resultData = {
        basePerSqm: Math.round(results.basePerSqm),
        adjustedPerSqm: Math.round(results.adjustedPerSqm),
        estimatedPrice: Math.round(results.estimatedPrice),
        lowRange: Math.round(results.lowRange),
        highRange: Math.round(results.highRange),
        marketGrowth: results.marketGrowth,
      };

      const { error } = await supabase.from("tool_results").insert({
        user_id: user.id,
        tool_type: "price_checker",
        title: `Price Checker - ${city} ${propertyType}`,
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
              <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[15px] bg-[#1976D2] text-white">
                <TrendingUp size={22} strokeWidth={2.2} />
              </div>

              <div>
                <h1 className="text-[42px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340]">
                  Price Checker
                </h1>

                <p className="mt-[6px] text-[17px] text-[#4B5563]">
                  Compare property prices and market trends
                </p>
              </div>
            </div>

            {/* MAIN LAYOUT */}
            <div className="grid gap-[24px] lg:grid-cols-[450px_1fr]">
              {/* LEFT PANEL */}
              <div>
                <div className="sticky top-[105px] rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <h2 className="mb-[26px] text-[22px] font-semibold text-[#0F2340]">
                    Property Details
                  </h2>

                  <div className="space-y-[20px]">
                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        City
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#1976D2] focus:ring-4 focus:ring-[#1976D2]/10"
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
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#1976D2] focus:ring-4 focus:ring-[#1976D2]/10"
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
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] px-[16px] text-[16px] font-semibold outline-none focus:border-[#1976D2] focus:ring-4 focus:ring-[#1976D2]/10"
                      />
                    </div>

                    <div>
                      <label className="mb-[8px] block text-[15px] font-medium text-[#374151]">
                        Condition
                      </label>
                      <select
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        className="h-[52px] w-full rounded-[14px] border border-[#D1D5DB] bg-white px-[16px] text-[16px] font-medium outline-none focus:border-[#1976D2] focus:ring-4 focus:ring-[#1976D2]/10"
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
                    className="mt-[28px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#1976D2] px-[20px] py-[14px] text-[17px] font-semibold text-white transition hover:bg-[#1565C0] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <Save size={16} />
                    {saving ? "Saving..." : "Save Result"}
                  </button>
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div className="space-y-[24px]">
                {/* TOP RESULT */}
                <div className="rounded-[22px] bg-[#1976D2] px-[34px] py-[30px] text-white">
                  <p className="mb-[10px] text-[16px] text-white/85">
                    Estimated Property Value
                  </p>

                  <h2 className="text-[52px] font-bold tracking-[-0.03em]">
                    {formatEuro(results.estimatedPrice)}
                  </h2>

                  <p className="mt-[10px] text-[16px] text-white/90">
                    Based on location, property type, area and condition
                  </p>
                </div>

                {/* STATS */}
                <div className="grid gap-[20px] md:grid-cols-3">
                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#EEF4FB] text-[#1976D2]">
                      <BadgeEuro size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Price per m²
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {formatEuro(results.adjustedPerSqm)}
                    </h3>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#EEF6EF] text-[#2E7D32]">
                      <TrendingUp size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Market Growth
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      +{results.marketGrowth}%
                    </h3>
                  </div>

                  <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-[24px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                    <div className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#FFF7E8] text-[#C98A10]">
                      <Home size={20} />
                    </div>
                    <p className="mb-[8px] text-[15px] text-[#4B5563]">
                      Selected Area
                    </p>
                    <h3 className="text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
                      {area} m²
                    </h3>
                  </div>
                </div>

                {/* PRICE RANGE */}
                <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <h2 className="mb-[24px] text-[24px] font-semibold text-[#0F2340]">
                    Estimated Price Range
                  </h2>

                  <div className="grid gap-[18px] md:grid-cols-2">
                    <div className="rounded-[16px] bg-[#F8FAFC] px-[22px] py-[20px]">
                      <p className="mb-[6px] text-[15px] text-[#4B5563]">
                        Lower Estimate
                      </p>
                      <h3 className="text-[28px] font-bold text-[#0F2340]">
                        {formatEuro(results.lowRange)}
                      </h3>
                    </div>

                    <div className="rounded-[16px] bg-[#F8FAFC] px-[22px] py-[20px]">
                      <p className="mb-[6px] text-[15px] text-[#4B5563]">
                        Upper Estimate
                      </p>
                      <h3 className="text-[28px] font-bold text-[#0F2340]">
                        {formatEuro(results.highRange)}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* LOCATION SUMMARY */}
                <div className="rounded-[22px] bg-[#10284d] px-[30px] py-[26px] text-white">
                  <div className="flex flex-col items-start justify-between gap-[18px] md:flex-row md:items-center">
                    <div>
                      <h3 className="mb-[8px] text-[26px] font-bold tracking-[-0.02em]">
                        Ready to explore this market?
                      </h3>
                      <p className="max-w-[760px] text-[16px] text-white/90">
                        Discover neighborhoods, compare listings and connect with verified professionals in {city}.
                      </p>
                    </div>

                    <button className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-[24px] py-[14px] text-[16px] font-semibold text-white transition hover:bg-[#D9AF2C]">
                      Explore More
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>

                {/* EXTRA INFO */}
                <div className="rounded-[22px] border border-[#E5E7EB] bg-white p-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <div className="flex items-start gap-4">
                    <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#EEF4FB] text-[#1976D2]">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <h3 className="mb-[6px] text-[20px] font-semibold text-[#0F2340]">
                        Selected Market: {city}
                      </h3>
                      <p className="text-[16px] leading-[1.6] text-[#4B5563]">
                        This estimate uses a city-level market baseline, adjusted by property type and condition to give a realistic pricing range.
                      </p>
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