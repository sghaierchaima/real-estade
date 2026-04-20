"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/layout/navbar";
import Footer from "@/app/components/layout/footer";
import {
  getProfessionalsByType,
  ProfessionalCard,
  ProfessionalType,
} from "@/app/lib/professionals";
import {
  BadgeCheck,
  Search,
  Star,
  Globe2,
  PhoneCall,
  ChevronRight,
  Building2,
  Clock3,
  Users,
  TrendingUp,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

type PageProps = {
  type: ProfessionalType;
  badge: string;
  title: string;
  description: string;
  ctaPrimary: string;
};

function getFallbackImage(type: ProfessionalType) {
  if (type === "mortgage_broker") {
    return "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80";
  }
  if (type === "real_estate_agent") {
    return "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80";
  }
  return "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&w=1200&q=80";
}

function getTypeLabel(type: ProfessionalType) {
  switch (type) {
    case "mortgage_broker":
      return "Mortgage Broker";
    case "real_estate_agent":
      return "Real Estate Agent";
    case "lawyer":
      return "Lawyer";
    default:
      return "Professional";
  }
}

function getTypeHighlights(type: ProfessionalType) {
  switch (type) {
    case "mortgage_broker":
      return [
        "Tailored lender comparison",
        "Document preparation support",
        "Financing advice for foreigners",
        "Negotiation of loan conditions",
      ];
    case "real_estate_agent":
      return [
        "Property search guidance",
        "Local market expertise",
        "Buyer & seller support",
        "Visit coordination assistance",
      ];
    case "lawyer":
      return [
        "Legal due diligence",
        "Contract review support",
        "Property transaction guidance",
        "Safer closing process",
      ];
    default:
      return [
        "Verified expertise",
        "Clear communication",
        "Fast support",
        "Trusted guidance",
      ];
  }
}

function getBenefits(type: ProfessionalType) {
  switch (type) {
    case "mortgage_broker":
      return [
        {
          title: "Loan comparison made simple",
          text: "Compare lenders, rates, and financing options with expert guidance.",
        },
        {
          title: "Support for international buyers",
          text: "Specialized assistance for expats and overseas investors.",
        },
        {
          title: "Safer financial decisions",
          text: "Understand costs, eligibility, and repayment expectations clearly.",
        },
        {
          title: "Better negotiation power",
          text: "Get stronger loan conditions and smoother approval support.",
        },
      ];
    case "real_estate_agent":
      return [
        {
          title: "Faster property search",
          text: "Find homes and opportunities that match your real needs.",
        },
        {
          title: "Local market expertise",
          text: "Work with agents who know pricing, neighborhoods, and demand.",
        },
        {
          title: "Smoother negotiations",
          text: "Get help presenting offers and negotiating better terms.",
        },
        {
          title: "Less stress, more clarity",
          text: "Receive guidance through visits, offers, and next steps.",
        },
      ];
    case "lawyer":
      return [
        {
          title: "Legal clarity from the start",
          text: "Understand risks, obligations, and documents before signing.",
        },
        {
          title: "Contract review support",
          text: "Avoid mistakes with experienced legal review of key paperwork.",
        },
        {
          title: "Transaction protection",
          text: "Reduce legal uncertainty during the property process.",
        },
        {
          title: "Confidence at closing",
          text: "Move forward knowing the legal side is under control.",
        },
      ];
    default:
      return [
        {
          title: "Trusted professionals",
          text: "Connect with experts suited to your property journey.",
        },
        {
          title: "Clear communication",
          text: "Get transparent guidance and reliable support.",
        },
        {
          title: "Better decisions",
          text: "Choose with more confidence and less uncertainty.",
        },
        {
          title: "Premium experience",
          text: "Enjoy a smoother and better organized process.",
        },
      ];
  }
}

export default function ProfessionalsListPage({
  type,
  badge,
  title,
  description,
  ctaPrimary,
}: PageProps) {
  const [items, setItems] = useState<ProfessionalCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getProfessionalsByType(type);
      setItems(data);
      setLoading(false);
    };

    load();
  }, [type]);

  const filteredItems = useMemo(() => {
    const q = search.toLowerCase().trim();

    if (!q) return items;

    return items.filter((item) => {
      const name = item.profiles?.full_name?.toLowerCase() ?? "";
      const email = item.profiles?.email?.toLowerCase() ?? "";
      const company = item.company_name?.toLowerCase() ?? "";
      const bio = item.bio?.toLowerCase() ?? "";
      const languages = item.languages?.join(" ").toLowerCase() ?? "";

      return (
        name.includes(q) ||
        email.includes(q) ||
        company.includes(q) ||
        bio.includes(q) ||
        languages.includes(q)
      );
    });
  }, [items, search]);

  const benefits = getBenefits(type);
  const highlights = getTypeHighlights(type);
  const averageRating =
    items.length > 0
      ? (
          items.reduce((acc, item) => acc + Number(item.rating || 0), 0) /
          items.length
        ).toFixed(1)
      : "0.0";

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F9FA] text-[#0F2340]">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-[#E6EAF0] bg-[linear-gradient(135deg,#F8F9FA_0%,#EEF3F8_45%,#F9F6EE_100%)]">
          <div className="absolute inset-0 opacity-40">
            <div className="h-full w-full bg-[radial-gradient(circle_at_top_right,rgba(201,162,39,0.10),transparent_28%),radial-gradient(circle_at_left,rgba(27,54,93,0.08),transparent_30%)]" />
          </div>

          <div className="relative mx-auto flex max-w-[1440px] flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-24">
            <div className="max-w-[720px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E0EA] bg-white/80 px-4 py-2 text-sm font-medium text-[#1B365D] backdrop-blur">
                <BadgeCheck className="h-4 w-4 text-[#C9A227]" />
                {badge}
              </div>

              <h1 className="mt-6 max-w-[760px] text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#0F2340] md:text-5xl lg:text-6xl">
                {title}
              </h1>

              <p className="mt-6 max-w-[650px] text-lg leading-8 text-[#667085]">
                {description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/register"
                  className="inline-flex h-14 items-center rounded-2xl bg-[#1B365D] px-7 text-base font-semibold text-white shadow-[0_12px_30px_rgba(27,54,93,0.20)] transition hover:bg-[#10284D]"
                >
                  {ctaPrimary}
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex h-14 items-center rounded-2xl border border-[#D5DDE8] bg-white px-7 text-base font-semibold text-[#1B365D] transition hover:bg-[#F5F8FB]"
                >
                  Contact our team
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#475467]">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#C9A227]" />
                  Verified professionals
                </div>
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-[#C9A227]" />
                  Fast response times
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#C9A227]" />
                  Premium support experience
                </div>
              </div>
            </div>

            <div className="w-full max-w-[480px] rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_60px_rgba(15,35,64,0.10)] backdrop-blur">
              <div className="rounded-[28px] bg-[linear-gradient(180deg,#1B365D_0%,#10284D_100%)] p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/70">Available experts</p>
                    <h2 className="mt-2 text-4xl font-semibold">{items.length}</h2>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-3">
                    <ShieldCheck className="h-7 w-7 text-[#F4D77B]" />
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-white/70">Category</p>
                    <p className="mt-2 text-lg font-semibold">
                      {getTypeLabel(type)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs text-white/70">Average rating</p>
                    <p className="mt-2 text-lg font-semibold">{averageRating}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-[#E8EDF3] bg-[#FBFCFD] px-4 py-4"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#2E7D32]" />
                    <span className="text-sm font-medium text-[#344054]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
                Why choose our experts
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#0F2340] md:text-4xl">
                Better guidance, better decisions
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-[#E4E7EC] bg-white p-7 shadow-[0_8px_24px_rgba(15,35,64,0.04)] transition hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(15,35,64,0.08)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgba(27,54,93,0.10),rgba(201,162,39,0.16))] text-[#1B365D]">
                  <BadgeCheck className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-[#0F2340]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-[#667085]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SEARCH + LIST */}
        <section className="mx-auto max-w-[1440px] px-6 py-6 lg:px-10 lg:py-10">
          <div className="rounded-[36px] border border-[#E4E7EC] bg-white p-6 shadow-[0_10px_30px_rgba(15,35,64,0.04)] md:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#C9A227]">
                  Top professionals
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#0F2340] md:text-4xl">
                  Discover trusted {getTypeLabel(type).toLowerCase()}s
                </h2>
                <p className="mt-4 max-w-[720px] text-[16px] leading-7 text-[#667085]">
                  Browse verified profiles, compare expertise, and connect with
                  professionals suited to your project.
                </p>
              </div>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B365D]"
              >
                Join as a professional
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8">
              <div className="relative max-w-[640px]">
                <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  type="text"
                  placeholder="Search professionals..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-white pl-14 pr-4 text-[17px] text-[#0F2340] outline-none placeholder:text-[#98A2B3] focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                />
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-[#667085]">Loading professionals...</div>
            ) : filteredItems.length === 0 ? (
              <div className="py-12 text-[#667085]">No professionals found.</div>
            ) : (
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-[30px] border border-[#E7EBF1] bg-[#FCFCFD] shadow-[0_10px_26px_rgba(15,35,64,0.04)]"
                  >
                    <div className="relative h-[260px] overflow-hidden">
                      <img
                        src={item.profiles?.avatar_url || getFallbackImage(type)}
                        alt={item.profiles?.full_name || "Professional"}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />

                      {item.company_name ? (
                        <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-[#1B365D] backdrop-blur">
                          {item.company_name}
                        </div>
                      ) : null}

                      {item.is_featured ? (
                        <div className="absolute right-5 top-5 rounded-full bg-[#FFF7E2] px-4 py-2 text-sm font-semibold text-[#B78103]">
                          Featured
                        </div>
                      ) : null}
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-semibold text-[#0F2340]">
                            {item.profiles?.full_name || "Unnamed professional"}
                          </h3>
                          <p className="mt-2 text-[15px] text-[#667085]">
                            {getTypeLabel(item.professional_type)}
                          </p>
                        </div>

                        <div className="inline-flex items-center gap-1 rounded-full bg-[#FFF7E2] px-3 py-2 text-sm font-semibold text-[#B78103]">
                          <Star className="h-4 w-4 fill-current" />
                          {Number(item.rating || 0).toFixed(1)}
                        </div>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-[#E7EBF1] bg-white p-4">
                          <p className="text-xs text-[#98A2B3]">Reviews</p>
                          <p className="mt-2 text-base font-semibold text-[#0F2340]">
                            {item.reviews_count || 0}
                          </p>
                        </div>
                        <div className="rounded-2xl border border-[#E7EBF1] bg-white p-4">
                          <p className="text-xs text-[#98A2B3]">Clients</p>
                          <p className="mt-2 text-base font-semibold text-[#0F2340]">
                            {item.clients_count || 0}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 space-y-3 text-sm text-[#475467]">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-[#1B365D]" />
                          {item.company_name || "Independent professional"}
                        </div>

                        <div className="flex items-center gap-2">
                          <Globe2 className="h-4 w-4 text-[#1B365D]" />
                          {item.languages?.length
                            ? item.languages.join(", ")
                            : "Languages not specified"}
                        </div>

                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-[#1B365D]" />
                          {Number(item.rating || 0).toFixed(1)} rating
                        </div>
                      </div>

                      <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-[#667085]">
                        {item.bio ||
                          "Professional profile description not available yet."}
                      </p>

                      <div className="mt-6 flex gap-3">
                        <button className="inline-flex h-12 flex-1 items-center justify-center rounded-2xl border border-[#D5DDE8] bg-white text-sm font-semibold text-[#1B365D] transition hover:bg-[#F6F8FB]">
                          View profile
                        </button>
                        <button className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#1B365D] text-sm font-semibold text-white transition hover:bg-[#10284D]">
                          <PhoneCall className="h-4 w-4" />
                          Contact
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}