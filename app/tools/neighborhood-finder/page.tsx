"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabase";
import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import {
  MapPin,
  School,
  TramFront,
  ShoppingCart,
  Coffee,
  Star,
  TrendingUp,
  Save,
} from "lucide-react";

type Neighborhood = {
  name: string;
  description: string;
  tags: string[];
  avgPrice: string;
  pricePerSqm: string;
  growth: string;
  scores: {
    schools: number;
    transport: number;
    amenities: number;
    safety: number;
  };
};

const neighborhoods: Neighborhood[] = [
  {
    name: "Cascais",
    description:
      "Coastal town with beautiful beaches and excellent international schools",
    tags: ["Beach", "International Schools", "Expat Friendly"],
    avgPrice: "€450,000",
    pricePerSqm: "€4,500/m²",
    growth: "+12%",
    scores: {
      schools: 4.8,
      transport: 4.5,
      amenities: 4.7,
      safety: 4.9,
    },
  },
  {
    name: "Alfama",
    description:
      "Historic Lisbon neighborhood with traditional charm and culture",
    tags: ["Historic", "City Center", "Culture"],
    avgPrice: "€380,000",
    pricePerSqm: "€5,200/m²",
    growth: "+8%",
    scores: {
      schools: 4.2,
      transport: 4.8,
      amenities: 4.6,
      safety: 4.5,
    },
  },
  {
    name: "Parque das Nações",
    description:
      "Modern waterfront district with contemporary architecture",
    tags: ["Modern", "Waterfront", "Family Friendly"],
    avgPrice: "€420,000",
    pricePerSqm: "€4,800/m²",
    growth: "+15%",
    scores: {
      schools: 4.6,
      transport: 4.9,
      amenities: 4.8,
      safety: 4.8,
    },
  },
  {
    name: "Sintra",
    description:
      "UNESCO World Heritage site with palaces and natural beauty",
    tags: ["Nature", "Historic", "Peaceful"],
    avgPrice: "€320,000",
    pricePerSqm: "€3,200/m²",
    growth: "+10%",
    scores: {
      schools: 4.4,
      transport: 3.8,
      amenities: 4.0,
      safety: 4.9,
    },
  },
];

function ScoreItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="mb-[10px] flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#F7F3E8] text-[#C9A227]">
        {icon}
      </div>

      <p className="text-[15px] text-[#4B5563]">{label}</p>

      <div className="mt-[4px] flex items-center gap-1 text-[15px] font-semibold text-[#0F2340]">
        <Star size={14} fill="#C9A227" className="text-[#C9A227]" />
        {value}
      </div>
    </div>
  );
}

function NeighborhoodCard({
  item,
  onSave,
  savingName,
}: {
  item: Neighborhood;
  onSave: (item: Neighborhood) => Promise<void>;
  savingName: string | null;
}) {
  const isSaving = savingName === item.name;

  return (
    <div
      className="
        rounded-[22px] border border-[#E5E7EB] bg-white px-[30px] py-[28px]
        shadow-[0_2px_6px_rgba(8,26,51,0.04)]
        transition-all duration-300 ease-out
        hover:shadow-[0_14px_40px_rgba(8,26,51,0.12)]
        hover:-translate-y-[4px]
      "
    >
      <div className="grid gap-[28px] lg:grid-cols-[1.45fr_0.55fr_0.85fr]">
        <div>
          <h2 className="mb-[10px] text-[28px] font-bold tracking-[-0.02em] text-[#0F2340]">
            {item.name}
          </h2>

          <p className="mb-[16px] text-[17px] leading-[1.55] text-[#4B5563]">
            {item.description}
          </p>

          <div className="mb-[28px] flex flex-wrap gap-[10px]">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#EEF1F4] px-[14px] py-[6px] text-[14px] font-medium text-[#1B365D]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-y-[26px] md:grid-cols-4">
            <ScoreItem
              icon={<School size={20} />}
              label="Schools"
              value={item.scores.schools}
            />
            <ScoreItem
              icon={<TramFront size={20} />}
              label="Transport"
              value={item.scores.transport}
            />
            <ScoreItem
              icon={<ShoppingCart size={20} />}
              label="Amenities"
              value={item.scores.amenities}
            />
            <ScoreItem
              icon={<Coffee size={20} />}
              label="Safety"
              value={item.scores.safety}
            />
          </div>
        </div>

        <div className="flex flex-col items-start lg:items-center">
          <p className="mb-[6px] text-[15px] text-[#4B5563]">Avg Price</p>

          <h3 className="text-[26px] font-bold tracking-[-0.02em] text-[#1B365D]">
            {item.avgPrice}
          </h3>

          <p className="mt-[2px] text-[14px] text-[#6B7280]">
            {item.pricePerSqm}
          </p>

          <div className="mt-[18px] flex items-center gap-1 text-[15px] font-semibold text-[#2E7D32]">
            <TrendingUp size={15} />
            {item.growth}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-[18px]">
          <div className="h-[150px] rounded-[18px] bg-[#DDE2E8]" />

          <div className="flex flex-col gap-[12px]">
            <button className="rounded-[16px] bg-[#1B365D] px-[24px] py-[13px] text-[16px] font-semibold text-white transition hover:bg-[#10284d]">
              View Details
            </button>

            <button
              onClick={() => onSave(item)}
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 rounded-[16px] border border-[#D9E0E7] bg-white px-[24px] py-[13px] text-[16px] font-semibold text-[#1B365D] transition hover:bg-[#F8F9FA] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Save size={16} />
              {isSaving ? "Saving..." : "Save Result"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NeighborhoodFinderPage() {
  const [savingName, setSavingName] = useState<string | null>(null);

  async function handleSaveNeighborhood(item: Neighborhood) {
    try {
      setSavingName(item.name);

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
        selectedNeighborhood: item.name,
      };

      const resultData = {
        name: item.name,
        description: item.description,
        tags: item.tags,
        avgPrice: item.avgPrice,
        pricePerSqm: item.pricePerSqm,
        growth: item.growth,
        scores: item.scores,
      };

      const { error } = await supabase.from("tool_results").insert({
        user_id: user.id,
        tool_type: "neighborhood_finder",
        title: `Neighborhood Finder - ${item.name}`,
        input_data: inputData,
        result_data: resultData,
      });

      if (error) {
        alert(error.message);
        return;
      }

      alert("Quartier sauvegardé avec succès.");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde :", error);
      alert("Une erreur est survenue lors de la sauvegarde.");
    } finally {
      setSavingName(null);
    }
  }

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA]">
        <section className="px-[140px] py-[56px]">
          <div className="mx-auto max-w-[1680px]">
            <div className="mb-[34px] flex items-center gap-[14px]">
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#E5A623] text-white">
                <MapPin size={24} strokeWidth={2.2} />
              </div>

              <div>
                <h1 className="text-[48px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340]">
                  Neighborhood Finder
                </h1>
                <p className="mt-[6px] text-[18px] text-[#4B5563]">
                  Explore Lisbon neighborhoods with data-driven insights
                </p>
              </div>
            </div>

            <div className="space-y-[30px]">
              {neighborhoods.map((item) => (
                <NeighborhoodCard
                  key={item.name}
                  item={item}
                  onSave={handleSaveNeighborhood}
                  savingName={savingName}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}