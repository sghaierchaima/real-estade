import Navbar from "../../app/components/layout/navbar";
import Footer from "../../app/components/layout/footer";
import ToolCard from "@/components/tools/ToolCard";
import {
  Calculator,
  DollarSign,
  MapPin,
  TrendingUp,
  Shield,
  BadgeCheck,
} from "lucide-react";

const tools = [
  {
    title: "Mortgage Calculator",
    description:
      "Calculate monthly payments, total interest, and see detailed amortization schedules for your property loan.",
    features: ["Monthly payments", "Interest breakdown", "Amortization schedule"],
    href: "/tools/mortgage-calculator",
    iconBg: "#10284d",
    icon: <Calculator size={22} strokeWidth={2.3} />,
  },
  {
    title: "Affordability Calculator",
    description:
      "Understand your true buying power based on income, debts, and financial health with personalized recommendations.",
    features: ["Income analysis", "Debt-to-income ratio", "Budget recommendations"],
    href: "/tools/affordability-calculator",
    iconBg: "#287b2b",
    icon: <DollarSign size={22} strokeWidth={2.3} />,
  },
  {
    title: "Neighborhood Finder",
    description:
      "Explore Lisbon neighborhoods with comprehensive data on schools, transport, amenities, and price trends.",
    features: ["School ratings", "Transport access", "Local amenities"],
    href: "/tools/neighborhood-finder",
    iconBg: "#e1a820",
    icon: <MapPin size={22} strokeWidth={2.3} />,
  },
  {
    title: "Price Checker",
    description:
      "Compare property prices across neighborhoods and identify fair market values with real-time data.",
    features: ["Price comparisons", "Market trends", "Value analysis"],
    href: "/tools/price-checker",
    iconBg: "#2b77d8",
    icon: <TrendingUp size={22} strokeWidth={2.3} />,
  },
  {
    title: "True Cost Calculator",
    description:
      "See the complete picture: property price, taxes, notary fees, registration, and all hidden costs.",
    features: ["All taxes included", "Notary fees", "Hidden costs revealed"],
    href: "/tools/true-cost-calculator",
    iconBg: "#dc2d2d",
    icon: <Shield size={22} strokeWidth={2.3} />,
  },
  {
    title: "Property Valuation",
    description:
      "Get instant property valuations based on location, size, condition, and current market conditions.",
    features: ["Instant valuations", "Market data", "Investment potential"],
    href: "/tools/property-valuation",
    iconBg: "#7b26b8",
    icon: <BadgeCheck size={22} strokeWidth={2.3} />,
  },
];

export default function ToolsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#f8f9fa]">
        <section className="px-[140px] pb-[34px] pt-[54px]">
          <div className="mx-auto max-w-[1680px] text-center">
            <div className="animate-fade-up mb-[28px] inline-flex items-center rounded-full bg-[#dfe5eb] px-[22px] py-[14px] text-[17px] font-medium text-[#10284d]">
              <Calculator size={18} className="mr-2" />
              All Tools Free • No Login Required
            </div>

            <h1 className="animate-fade-up-delay-1 mx-auto mb-[24px] max-w-[1120px] text-[56px] font-bold leading-[1.08] tracking-[-0.03em] text-[#081a33]">
              Professional-Grade Property Tools
            </h1>

            <p className="animate-fade-up-delay-2 mx-auto max-w-[820px] text-[20px] leading-[1.85] text-[#6f7c91] font-normal tracking-[0.015em]">
              Make informed decisions with our comprehensive suite of calculators and
              analysis tools. Designed specifically for foreign buyers purchasing property in
              Portugal.
            </p>
          </div>
        </section>

        <section className="px-[140px] py-[34px]">
          <div className="mx-auto grid max-w-[1680px] gap-[22px] lg:grid-cols-3">
            {tools.map((tool) => (
              <ToolCard
                key={tool.title}
                title={tool.title}
                description={tool.description}
                features={tool.features}
                href={tool.href}
                iconBg={tool.iconBg}
                icon={tool.icon}
              />
            ))}
          </div>
        </section>

        <section className="px-[140px] pb-[60px] pt-[10px]">
          <div className="mx-auto max-w-[1680px] rounded-[26px] bg-[#10284d] px-[42px] py-[44px] text-white">
            <h2 className="text-center text-[32px] font-semibold tracking-[-0.02em]">
              How Our Tools Work for You
            </h2>

            <p className="mx-auto mb-[50px] mt-[12px] max-w-[780px] text-center text-[18px] leading-[1.6] text-white/85">
              Use tools freely, your profile builds automatically, unlock professional
              matching
            </p>

            <div className="grid gap-[28px] md:grid-cols-3">
              <div className="animate-fade-up text-center">
                <div className="mx-auto mb-[18px] flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d4a91f] text-[20px] font-semibold text-white">
                  01
                </div>

                <h3 className="mb-[10px] text-[20px] font-semibold">Use Free Tools</h3>

                <p className="mx-auto max-w-[300px] text-[15px] leading-[1.6] text-white/85">
                  Start with any calculator. No login required. Get instant, accurate
                  results.
                </p>
              </div>

              <div className="animate-fade-up-delay-1 text-center">
                <div className="mx-auto mb-[18px] flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d4a91f] text-[20px] font-semibold text-white">
                  02
                </div>

                <h3 className="mb-[10px] text-[20px] font-semibold">Profile Builds</h3>

                <p className="mx-auto max-w-[320px] text-[15px] leading-[1.6] text-white/85">
                  As you use tools, your buyer profile builds automatically. Save and compare
                  results.
                </p>
              </div>

              <div className="animate-fade-up-delay-2 text-center">
                <div className="mx-auto mb-[18px] flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#d4a91f] text-[20px] font-semibold text-white">
                  03
                </div>

                <h3 className="mb-[10px] text-[20px] font-semibold">Get Matched</h3>

                <p className="mx-auto max-w-[320px] text-[15px] leading-[1.6] text-white/85">
                  Unlock personalized matches with verified professionals who fit your needs.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}