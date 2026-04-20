"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import { supabase } from "@/app/lib/supabase";
import {
  BadgeCheck,
  Scale,
  ShieldCheck,
  FileCheck,
  Globe2,
  PhoneCall,
  Star,
  Users,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

type Lawyer = {
  id: string;
  name: string;
  title: string;
  firm: string;
  rating: number;
  reviews: number;
  experience: string;
  languages: string;
  speciality: string;
  image: string;
};

const benefits = [
  {
    icon: Scale,
    title: "Legal protection",
    text: "Ensure all contracts and transactions are legally secure.",
  },
  {
    icon: FileCheck,
    title: "Due diligence",
    text: "Verify property ownership, debts, and legal risks before buying.",
  },
  {
    icon: ShieldCheck,
    title: "Secure transactions",
    text: "Avoid legal issues during and after the purchase.",
  },
  {
    icon: Globe2,
    title: "Support for expats",
    text: "Specialized legal help for foreign buyers in Portugal.",
  },
];

export default function LawyersPage() {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLawyers = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("professional_profiles")
        .select(`
          id,
          professional_type,
          company_name,
          bio,
          languages,
          rating,
          reviews_count,
          clients_count,
          verification_status,
          profiles!inner (
            full_name,
            email,
            avatar_url,
            role
          )
        `)
        .eq("professional_type", "Lawyer")
        .eq("verification_status", "active");

      if (error) {
        console.error("LOAD LAWYERS ERROR:", error);
        setLawyers([]);
        setLoading(false);
        return;
      }

      const formatted: Lawyer[] = (data ?? []).map((item: any) => ({
        id: item.id,
        name: item.profiles?.full_name ?? "Unnamed Lawyer",
        title: "Real Estate Lawyer",
        firm: item.company_name ?? "Independent Legal Practice",
        rating: Number(item.rating || 0),
        reviews: Number(item.reviews_count || 0),
        experience: "Experienced Professional",
        languages: item.languages?.length ? item.languages.join(", ") : "EN, PT",
        speciality: item.bio ?? "Property law and transaction security.",
        image:
          item.profiles?.avatar_url ||
          "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
      }));

      setLawyers(formatted);
      setLoading(false);
    };

    loadLawyers();
  }, []);

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA] text-[#0F2340]">
        <section className="border-b bg-gradient-to-br from-[#F8F9FA] to-[#EEF3F8] px-6 py-20 lg:px-10">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-10 lg:flex-row">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm text-[#1B365D]">
                <BadgeCheck className="h-4 w-4 text-[#C9A227]" />
                Trusted Legal Experts
              </div>

              <h1 className="mt-6 text-5xl font-semibold leading-tight">
                Secure your property with expert legal guidance
              </h1>

              <p className="mt-6 max-w-xl text-lg text-[#667085]">
                Work with experienced real estate lawyers to ensure safe,
                transparent, and legally compliant property transactions.
              </p>

              <div className="mt-8 flex gap-4">
                <button className="rounded-xl bg-[#1B365D] px-6 py-3 font-semibold text-white">
                  Get legal help
                </button>
                <button className="rounded-xl border px-6 py-3 font-semibold">
                  Learn more
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-[#1B365D] p-8 text-white shadow-xl">
              <Scale className="mb-4 h-10 w-10 text-[#F4D77B]" />
              <h2 className="text-3xl font-bold">100% Secure</h2>
              <p className="mt-2 text-sm text-white/70">
                Verified lawyers for safe transactions
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1400px] gap-6 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <Icon className="h-6 w-6 text-[#1B365D]" />
                <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{b.text}</p>
              </div>
            );
          })}
        </section>

        <section className="mx-auto max-w-[1400px] px-6 pb-20">
          <h2 className="mb-10 text-3xl font-semibold">
            Top Real Estate Lawyers
          </h2>

          {loading ? (
            <div className="text-[#667085]">Loading lawyers...</div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              {lawyers.map((lawyer) => (
                <div
                  key={lawyer.id}
                  className="overflow-hidden rounded-2xl border bg-white shadow-sm"
                >
                  <img
                    src={lawyer.image}
                    alt={lawyer.name}
                    className="h-60 w-full object-cover"
                  />

                  <div className="p-6">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{lawyer.name}</h3>
                        <p className="text-sm text-gray-500">{lawyer.title}</p>
                      </div>

                      <div className="flex items-center gap-1 text-[#B78103]">
                        <Star className="h-4 w-4 fill-current" />
                        {lawyer.rating}
                      </div>
                    </div>

                    <div className="mt-4 space-y-1 text-sm text-gray-500">
                      <p>🏢 {lawyer.firm}</p>
                      <p>🌍 {lawyer.languages}</p>
                      <p>📈 {lawyer.experience}</p>
                      <p>🛡️ {lawyer.speciality}</p>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <button className="flex-1 rounded-xl border py-2">
                        View
                      </button>
                      <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1B365D] py-2 text-white">
                        <PhoneCall className="h-4 w-4" />
                        Contact
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}