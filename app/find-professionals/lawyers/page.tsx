"use client";

import { useEffect, useState } from "react";
import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import { Scale, Star, MapPin, Globe, BadgeCheck } from "lucide-react";
import { getProfessionalsByType, Professional } from "@/app/lib/professionals";

function LawyerCard({ lawyer }: { lawyer: Professional }) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[30px] py-[28px] shadow-[0_2px_6px_rgba(8,26,51,0.03)] transition-all duration-300 hover:-translate-y-[3px] hover:shadow-[0_14px_30px_rgba(8,26,51,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#5B6D8A_0%,#C9A227_100%)] text-[20px] font-semibold text-white">
            {lawyer.full_name?.charAt(0).toUpperCase() || "L"}
          </div>

          <div>
            <div className="mb-[6px] flex items-center gap-2">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#0F2340]">
                {lawyer.full_name}
              </h2>

              {lawyer.is_verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F2E9] px-[10px] py-[4px] text-[12px] font-medium text-[#2E7D32]">
                  <BadgeCheck size={12} />
                  Verified
                </span>
              )}
            </div>

            <p className="mb-[10px] text-[16px] font-medium text-[#E5A623]">
              {lawyer.company || "Independent Lawyer"}
            </p>

            <p className="max-w-[760px] text-[16px] leading-[1.6] text-[#4B5563]">
              {lawyer.bio || "Property lawyer specialized in secure transactions and legal guidance for international buyers."}
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className="mb-[8px] flex items-center justify-end gap-1 text-[18px] font-semibold text-[#C9A227]">
            <Star size={16} fill="#C9A227" className="text-[#C9A227]" />
            {lawyer.rating ?? 0}
          </div>

          <p className="text-[14px] text-[#6B7280]">
            {lawyer.review_count ?? 0} reviews
          </p>
        </div>
      </div>

      <div className="mt-[22px] flex flex-wrap gap-[12px] text-[14px] text-[#4B5563]">
        {lawyer.city && (
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-[14px] py-[8px]">
            <MapPin size={14} />
            {lawyer.city}
          </div>
        )}

        <div className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-[14px] py-[8px]">
          <Scale size={14} />
          {lawyer.years_experience ?? 0} years experience
        </div>

        {lawyer.languages && lawyer.languages.length > 0 && (
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F3F4F6] px-[14px] py-[8px]">
            <Globe size={14} />
            {lawyer.languages.join(", ")}
          </div>
        )}
      </div>

      <div className="mt-[24px] flex flex-wrap gap-[14px]">
        <button className="rounded-[14px] bg-[#E5A623] px-[22px] py-[12px] text-[15px] font-semibold text-white transition hover:bg-[#cf951f]">
          Contact Lawyer
        </button>

        <button className="rounded-[14px] border border-[#D1D5DB] bg-white px-[22px] py-[12px] text-[15px] font-semibold text-[#1B365D] transition hover:bg-[#F8FAFC]">
          View Profile
        </button>
      </div>
    </div>
  );
}

export default function LawyersPage() {
  const [lawyers, setLawyers] = useState<Professional[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLawyers() {
      const data = await getProfessionalsByType("lawyer");
      setLawyers(data);
      setLoading(false);
    }

    loadLawyers();
  }, []);

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA] min-h-screen">
        <section className="px-[140px] py-[50px]">
          <div className="mx-auto max-w-[1680px]">
            <div className="mb-[28px] flex items-center gap-[12px]">
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[16px] bg-[#E5A623] text-white">
                <Scale size={22} />
              </div>

              <div>
                <h1 className="text-[36px] font-bold text-[#0F2340]">
                  Property Lawyers
                </h1>

                <p className="text-[16px] text-[#4B5563]">
                  {loading ? "Loading..." : `${lawyers.length} verified lawyers ready to help`}
                </p>
              </div>
            </div>

            <div className="space-y-[24px]">
              {!loading && lawyers.length === 0 && (
                <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[40px] py-[60px] text-center shadow-[0_2px_6px_rgba(8,26,51,0.03)]">
                  <p className="text-[17px] text-[#4B5563]">
                    No lawyers found for now.
                  </p>
                </div>
              )}

              {lawyers.map((lawyer) => (
                <LawyerCard key={lawyer.id} lawyer={lawyer} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}