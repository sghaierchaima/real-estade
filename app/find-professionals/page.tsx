"use client";

import { useEffect, useState } from "react";
import Navbar from "../../app/components/layout/navbar";
import Footer from "../../app/components/layout/footer";
import Link from "next/link";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Users,
  Scale,
  Star,
  ArrowRight,
  Globe,
} from "lucide-react";
import { getProfessionalCounts } from "@/app/lib/professionals";

type ProfessionalCardProps = {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  description: string;
  count: number;
  rating: number;
  buttonLabel: string;
  href: string;
};

function ProfessionalCard({
  icon,
  iconBg,
  title,
  description,
  count,
  rating,
  buttonLabel,
  href,
}: ProfessionalCardProps) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[38px] py-[38px] shadow-[0_2px_8px_rgba(8,26,51,0.03)] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_18px_40px_rgba(8,26,51,0.10)]">
      <div
        className="mb-[34px] flex h-[56px] w-[56px] items-center justify-center rounded-[18px] text-white"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>

      <h2 className="mb-[22px] text-[22px] font-bold tracking-[-0.02em] text-[#0F2340]">
        {title}
      </h2>

      <p className="mb-[48px] text-[17px] leading-[1.55] text-[#4B5563]">
        {description}
      </p>

      <div className="mb-[30px] grid grid-cols-2 gap-[20px]">
        <div>
          <div className="text-[22px] font-bold text-[#0F2340]">{count}</div>
          <div className="text-[15px] text-[#4B5563]">
            Verified Professionals
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 text-[22px] font-bold text-[#C9A227]">
            <Star size={16} fill="#C9A227" />
            {rating}
          </div>
          <div className="text-[15px] text-[#4B5563]">Avg Rating</div>
        </div>
      </div>

      <div className="mb-[26px] h-px bg-[#E5E7EB]" />

      <Link
        href={href}
        className="inline-flex w-full items-center justify-center gap-3 rounded-[16px] bg-[#1B365D] px-[24px] py-[14px] text-[16px] font-semibold text-white !text-white no-underline transition hover:bg-[#10284d] hover:!text-white"
      >
        {buttonLabel}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}

function WhyItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-[20px] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white/10 text-white">
        {icon}
      </div>

      <h3 className="mb-[10px] text-[18px] font-bold text-white">{title}</h3>

      <p className="mx-auto max-w-[260px] text-[15px] text-white/90">
        {text}
      </p>
    </div>
  );
}

export default function FindProfessionalsPage() {
  const [counts, setCounts] = useState({
    brokers: 0,
    agents: 0,
    lawyers: 0,
  });

  useEffect(() => {
    async function loadCounts() {
      const data = await getProfessionalCounts();
      setCounts(data);
    }

    loadCounts();
  }, []);

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA]">
        <section className="px-[140px] pb-[70px] pt-[56px]">
          <div className="mx-auto max-w-[1680px]">
            <div className="mb-[52px] text-center">
              <div className="mb-[26px] inline-flex items-center gap-2 rounded-full bg-[#E7F2E9] px-[20px] py-[10px] text-[15px] font-medium text-[#2E7D32]">
                <BadgeCheck size={14} />
                100% Verified Professionals
              </div>

              <h1 className="mx-auto mb-[22px] max-w-[1100px] text-[50px] font-bold leading-[1.05] tracking-[-0.04em] text-[#0F2340]">
                Find Your Trusted Professionals
              </h1>

              <p className="mx-auto max-w-[720px] text-[20px] leading-[1.6] text-[#4B5563]">
                All professionals are verified, background-checked, and experienced with
                foreign buyers. Rated and reviewed by real buyers like you.
              </p>
            </div>

            <div className="grid gap-[36px] lg:grid-cols-3">
              <ProfessionalCard
                icon={<BriefcaseBusiness size={24} />}
                iconBg="#1B365D"
                title="Mortgage Brokers"
                description="Get pre-approved and find the best mortgage rates from licensed brokers who specialize in foreign buyers."
                count={counts.brokers}
                rating={4.9}
                buttonLabel="Browse Mortgage Brokers"
                href="/find-professionals/mortgage-brokers"
              />

              <ProfessionalCard
                icon={<Users size={24} />}
                iconBg="#2E7D32"
                title="Real Estate Agents"
                description="Work with experienced agents who understand international buyers and speak your language fluently."
                count={counts.agents}
                rating={4.8}
                buttonLabel="Browse Real Estate Agents"
                href="/find-professionals/real-estate-agents"
              />

              <ProfessionalCard
                icon={<Scale size={24} />}
                iconBg="#E5A623"
                title="Property Lawyers"
                description="Ensure a safe closing with English-speaking lawyers specialized in Portuguese property law."
                count={counts.lawyers}
                rating={4.9}
                buttonLabel="Browse Property Lawyers"
                href="/find-professionals/lawyers"
              />
            </div>

            <div className="mt-[78px] rounded-[30px] bg-[#163764] px-[54px] py-[58px] text-white">
              <h2 className="mb-[14px] text-center text-[26px] font-bold">
                Why Choose Our Verified Professionals?
              </h2>

              <p className="mx-auto mb-[50px] max-w-[700px] text-center text-[16px] text-white/90">
                Every professional goes through our rigorous verification process
              </p>

              <div className="grid gap-[30px] md:grid-cols-2 xl:grid-cols-4">
                <WhyItem
                  icon={<BadgeCheck size={26} />}
                  title="100% Verified"
                  text="Background checks, license verification, and credential validation"
                />

                <WhyItem
                  icon={<Globe size={26} />}
                  title="English Speaking"
                  text="Fluent English speakers experienced with international clients"
                />

                <WhyItem
                  icon={<Star size={26} />}
                  title="Rated & Reviewed"
                  text="Real reviews from verified buyers who worked with them"
                />

                <WhyItem
                  icon={<Users size={26} />}
                  title="Buyer Specialists"
                  text="Specialized in helping foreign buyers navigate Portuguese property"
                />
              </div>
            </div>

            <div className="py-[70px] text-center">
              <h2 className="mb-[18px] text-[36px] font-bold text-[#0F2340]">
                Are you a professional?
              </h2>

              <p className="mx-auto mb-[34px] max-w-[720px] text-[18px] text-[#4B5563]">
                Join our network of verified professionals and connect with qualified international buyers
              </p>

              <Link
                href="/find-professionals/become-a-partner"
                className="inline-flex items-center justify-center rounded-[14px] border border-[#1B365D] px-[22px] py-[12px] text-[15px] font-medium text-[#1B365D] no-underline transition hover:bg-[#F3F4F6]"
              >
                Learn About Partnership
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}