import Navbar from "../../../app/components/layout/navbar";
import Footer from "../../../app/components/layout/footer";
import Link from "next/link";
import {
  BriefcaseBusiness,
  Users,
  TrendingUp,
  BadgeCheck,
  CheckCircle2,
} from "lucide-react";

function BenefitCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[22px] border border-[#E5E7EB] bg-white px-[34px] py-[38px] text-center shadow-[0_2px_8px_rgba(8,26,51,0.03)]">
      <div className="mb-[26px] flex justify-center text-[#C9A227]">
        {icon}
      </div>

      {/* 🔽 TITLE REDUCED */}
      <h3 className="mb-[18px] text-[22px] font-bold text-[#0F2340]">
        {title}
      </h3>

      <p className="text-[16px] leading-[1.55] text-[#4B5563]">
        {text}
      </p>
    </div>
  );
}

function RequirementItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4">
      <CheckCircle2 size={26} className="shrink-0 text-[#2E7D32]" />
      <span className="text-[17px] text-[#1B365D]">{text}</span>
    </div>
  );
}

export default function BecomePartnerPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA]">
        <section className="px-[140px] pb-[60px] pt-[56px]">
          <div className="mx-auto max-w-[1680px]">

            {/* HERO */}
            <div className="mb-[56px] text-center">
              
              <div className="mx-auto mb-[26px] flex h-[70px] w-[70px] items-center justify-center rounded-[20px] bg-[#1B365D] text-white">
                <BriefcaseBusiness size={30} />
              </div>

              {/* 🔽 TITLE REDUCED */}
              <h1 className="mx-auto mb-[22px] max-w-[1100px] text-[48px] font-bold leading-[1.08] tracking-[-0.04em] text-[#0F2340]">
                Join Our Network of Verified Mortgage Brokers
              </h1>

              <p className="mx-auto max-w-[720px] text-[20px] leading-[1.6] text-[#4B5563]">
                Connect with qualified international buyers actively searching for properties in Portugal
              </p>

              {/* BUTTON */}
              <div className="mt-[34px]">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-[14px] bg-[#1B365D] px-[42px] py-[16px] text-[16px] font-semibold text-white !text-white no-underline transition hover:bg-[#10284d] hover:!text-white"
                >
                  Apply to Join
                </Link>
              </div>
            </div>

            {/* BENEFITS */}
            <div className="grid gap-[36px] lg:grid-cols-3">
              
              <BenefitCard
                icon={<Users size={46} strokeWidth={1.8} />}
                title="Qualified Leads"
                text="Access buyers who are serious, pre-qualified, and ready to purchase"
              />

              <BenefitCard
                icon={<TrendingUp size={46} strokeWidth={1.8} />}
                title="Grow Your Business"
                text="Expand your client base with international buyers"
              />

              <BenefitCard
                icon={<BadgeCheck size={46} strokeWidth={1.8} />}
                title="Verified Badge"
                text="Stand out with our verified professional badge"
              />
            </div>

            {/* REQUIREMENTS */}
            <div className="mt-[80px] rounded-[26px] border border-[#E5E7EB] bg-white px-[46px] py-[56px] shadow-[0_2px_8px_rgba(8,26,51,0.03)]">

              {/* 🔽 TITLE REDUCED */}
              <h2 className="mb-[42px] text-center text-[32px] font-bold tracking-[-0.03em] text-[#0F2340]">
                Requirements
              </h2>

              <div className="mx-auto grid max-w-[920px] gap-y-[24px] md:grid-cols-2 md:gap-x-[60px]">
                
                <RequirementItem text="Valid mortgage broker license in Portugal" />
                <RequirementItem text="Minimum 2 years experience" />
                <RequirementItem text="Fluent English speaking" />
                <RequirementItem text="Experience with foreign buyers" />
                <RequirementItem text="Professional liability insurance" />
                <RequirementItem text="Clean background check" />
              
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}