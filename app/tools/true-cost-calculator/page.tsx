"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import { supabase } from "@/app/lib/supabase";
import {
  Shield,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Euro,
  FileText,
  Landmark,
  Scale,
  Home,
  RefreshCcw,
  Loader2,
  MapPin,
  Banknote,
  Building2,
  Sparkles,
} from "lucide-react";

type PropertyUse = "primary_residence" | "secondary_home" | "investment";
type Region = "mainland" | "madeira_azores";

type PropertyRow = {
  id: string;
  title: string | null;
  location: string | null;
  price: number | null;
  property_type: string | null;
};

type PropertySummary = {
  id: string;
  title: string;
  location: string;
  price: number;
  propertyType: string;
};

type IMTBracket = {
  upTo: number;
  rate: number;
  deduction: number;
};

const IMT_PRIMARY_MAINLAND_2026: IMTBracket[] = [
  { upTo: 106346, rate: 0, deduction: 0 },
  { upTo: 145470, rate: 0.02, deduction: 2126.92 },
  { upTo: 198347, rate: 0.05, deduction: 6489.62 },
  { upTo: 330539, rate: 0.07, deduction: 10456.56 },
  { upTo: 660982, rate: 0.08, deduction: 13761.95 },
  { upTo: 1150853, rate: 0.06, deduction: 0 },
  { upTo: Infinity, rate: 0.075, deduction: 0 },
];

const IMT_NON_PRIMARY_MAINLAND_2026: IMTBracket[] = [
  { upTo: 106346, rate: 0.01, deduction: 0 },
  { upTo: 145470, rate: 0.02, deduction: 1063.46 },
  { upTo: 198347, rate: 0.05, deduction: 5427.56 },
  { upTo: 330539, rate: 0.07, deduction: 9394.5 },
  { upTo: 633931, rate: 0.08, deduction: 12699.89 },
  { upTo: 1150853, rate: 0.06, deduction: 0 },
  { upTo: Infinity, rate: 0.075, deduction: 0 },
];

const IMT_PRIMARY_RA_2026: IMTBracket[] = [
  { upTo: 132933, rate: 0, deduction: 0 },
  { upTo: 181838, rate: 0.02, deduction: 2658.66 },
  { upTo: 247934, rate: 0.05, deduction: 8113.8 },
  { upTo: 413174, rate: 0.07, deduction: 13072.48 },
  { upTo: 826348, rate: 0.08, deduction: 17204.22 },
  { upTo: 1438567, rate: 0.06, deduction: 0 },
  { upTo: Infinity, rate: 0.075, deduction: 0 },
];

const IMT_NON_PRIMARY_RA_2026: IMTBracket[] = [
  { upTo: 132933, rate: 0.01, deduction: 0 },
  { upTo: 181838, rate: 0.02, deduction: 1329.33 },
  { upTo: 247934, rate: 0.05, deduction: 6784.47 },
  { upTo: 413174, rate: 0.07, deduction: 11743.15 },
  { upTo: 792288, rate: 0.08, deduction: 15874.89 },
  { upTo: 1438567, rate: 0.06, deduction: 0 },
  { upTo: Infinity, rate: 0.075, deduction: 0 },
];

function formatCurrency(value: number) {
  return `€${Math.round(value).toLocaleString()}`;
}

function parseNumber(value: string) {
  const cleaned = value.replace(/[^\d.]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

function getQueryString(params: Record<string, string | undefined | null>) {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, value);
    }
  });

  return search.toString();
}

function computeBracketTax(price: number, table: IMTBracket[]) {
  const bracket = table.find((item) => price <= item.upTo);
  if (!bracket) return 0;

  if (bracket.deduction > 0) {
    return Math.max(0, price * bracket.rate - bracket.deduction);
  }

  return price * bracket.rate;
}

function isEligibleForYoungExemption(params: {
  age: number;
  propertyUse: PropertyUse;
  firstHome: boolean;
  ownsOtherHome: boolean;
}) {
  const { age, propertyUse, firstHome, ownsOtherHome } = params;

  return (
    age > 0 &&
    age <= 35 &&
    propertyUse === "primary_residence" &&
    firstHome &&
    !ownsOtherHome
  );
}

function calculateRealisticIMT(params: {
  price: number;
  region: Region;
  propertyUse: PropertyUse;
  age: number;
  firstHome: boolean;
  ownsOtherHome: boolean;
}) {
  const { price, region, propertyUse, age, firstHome, ownsOtherHome } = params;

  if (price <= 0) {
    return { imt: 0, imtRelief: 0 };
  }

  const eligibleYoung = isEligibleForYoungExemption({
    age,
    propertyUse,
    firstHome,
    ownsOtherHome,
  });

  const isPrimary = propertyUse === "primary_residence";

  const table =
    region === "mainland"
      ? isPrimary
        ? IMT_PRIMARY_MAINLAND_2026
        : IMT_NON_PRIMARY_MAINLAND_2026
      : isPrimary
      ? IMT_PRIMARY_RA_2026
      : IMT_NON_PRIMARY_RA_2026;

  const grossImt = computeBracketTax(price, table);

  const youngFullExemptionCap = 316772;
  const youngPartialCutoff = 633453;

  let imtRelief = 0;

  if (eligibleYoung) {
    if (price <= youngFullExemptionCap) {
      imtRelief = grossImt;
    } else if (price <= youngPartialCutoff) {
      const capTax = computeBracketTax(youngFullExemptionCap, table);
      imtRelief = Math.min(capTax, grossImt);
    }
  }

  return {
    imt: Math.max(0, grossImt - imtRelief),
    imtRelief,
  };
}

function calculateStampDutyPurchase(params: {
  price: number;
  age: number;
  propertyUse: PropertyUse;
  firstHome: boolean;
  ownsOtherHome: boolean;
}) {
  const { price, age, propertyUse, firstHome, ownsOtherHome } = params;

  if (price <= 0) return { stampDutyPurchase: 0, stampDutyRelief: 0 };

  const gross = price * 0.008;

  const eligibleYoung = isEligibleForYoungExemption({
    age,
    propertyUse,
    firstHome,
    ownsOtherHome,
  });

  const youngFullExemptionCap = 316772;
  const youngPartialCutoff = 633453;

  let relief = 0;

  if (eligibleYoung) {
    if (price <= youngFullExemptionCap) {
      relief = gross;
    } else if (price <= youngPartialCutoff) {
      relief = youngFullExemptionCap * 0.008;
    }
  }

  return {
    stampDutyPurchase: Math.max(0, gross - relief),
    stampDutyRelief: relief,
  };
}

function calculateStampDutyMortgage(loanAmount: number, financing: boolean) {
  if (!financing || loanAmount <= 0) return 0;
  return loanAmount * 0.006;
}

function estimateNotaryAndRegistry() {
  return 1200;
}

function estimateLegalFees(price: number) {
  if (price <= 0) return 0;
  return Math.max(2200, price * 0.0045);
}

function estimateBankFees(loanAmount: number, financing: boolean) {
  if (!financing || loanAmount <= 0) return 0;
  return Math.max(1500, loanAmount * 0.004);
}

function SectionCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_8px_24px_rgba(15,35,64,0.05)] ${className}`}
    >
      {children}
    </div>
  );
}

function InputLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-2 block text-[14px] font-medium text-[#0F2340]">
      {children}
    </label>
  );
}

function FieldShell({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}

function ResultRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between ${
        strong
          ? "text-[17px] font-semibold text-[#0F2340]"
          : "text-[15px] text-[#4B5563]"
      }`}
    >
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export default function TrueCostCalculatorPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPriceFromUrl = searchParams.get("price") || "";
  const initialPropertyId = searchParams.get("propertyId") || "";
  const initialUse =
    (searchParams.get("use") as PropertyUse) || "primary_residence";
  const initialRegion =
    (searchParams.get("region") as Region) || "mainland";
  const initialAge = searchParams.get("age") || "35";
  const initialFinancing = searchParams.get("financing") || "yes";
  const initialDeposit = searchParams.get("deposit") || "";
  const initialFirstHome = searchParams.get("firstHome") || "yes";
  const initialOwnsOtherHome = searchParams.get("ownsOtherHome") || "no";

  const [priceInput, setPriceInput] = useState(initialPriceFromUrl);
  const [propertyId, setPropertyId] = useState(initialPropertyId);
  const [propertyUse, setPropertyUse] = useState<PropertyUse>(initialUse);
  const [region, setRegion] = useState<Region>(initialRegion);
  const [buyerAge, setBuyerAge] = useState(initialAge);
  const [financing, setFinancing] = useState(initialFinancing);
  const [depositInput, setDepositInput] = useState(initialDeposit);
  const [firstHome, setFirstHome] = useState(initialFirstHome);
  const [ownsOtherHome, setOwnsOtherHome] = useState(initialOwnsOtherHome);

  const [linkedProperty, setLinkedProperty] = useState<PropertySummary | null>(
    null
  );
  const [loadingProperty, setLoadingProperty] = useState(false);

  const didLoadPropertyRef = useRef(false);

  useEffect(() => {
    const loadProperty = async () => {
      if (!propertyId || didLoadPropertyRef.current) return;

      didLoadPropertyRef.current = true;
      setLoadingProperty(true);

      const { data, error } = await supabase
        .from("properties")
        .select("id, title, location, price, property_type")
        .eq("id", propertyId)
        .single();

      if (!error && data) {
        const row = data as PropertyRow;

        const normalized: PropertySummary = {
          id: row.id,
          title: row.title || "Untitled Property",
          location: row.location || "Portugal",
          price: Number(row.price || 0),
          propertyType: row.property_type || "Property",
        };

        setLinkedProperty(normalized);

        if (!priceInput && normalized.price > 0) {
          setPriceInput(String(normalized.price));
        }
      }

      setLoadingProperty(false);
    };

    loadProperty();
  }, [propertyId, priceInput]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const nextQuery = getQueryString({
        price: priceInput || undefined,
        propertyId: propertyId || undefined,
        use: propertyUse,
        region,
        age: buyerAge || undefined,
        financing,
        deposit: depositInput || undefined,
        firstHome,
        ownsOtherHome,
      });

      router.replace(`/tools/true-cost-calculator?${nextQuery}`, {
        scroll: false,
      });
    }, 350);

    return () => clearTimeout(timeout);
  }, [
    priceInput,
    propertyId,
    propertyUse,
    region,
    buyerAge,
    financing,
    depositInput,
    firstHome,
    ownsOtherHome,
    router,
  ]);

  const calculations = useMemo(() => {
    const propertyPrice = parseNumber(priceInput);
    const deposit = parseNumber(depositInput);
    const age = Number(buyerAge) || 35;
    const hasFinancing = financing === "yes";
    const isFirstHome = firstHome === "yes";
    const hasOtherHome = ownsOtherHome === "yes";

    const assumedLoanAmount = hasFinancing
      ? Math.max(0, propertyPrice - deposit)
      : 0;

    const { imt, imtRelief } = calculateRealisticIMT({
      price: propertyPrice,
      region,
      propertyUse,
      age,
      firstHome: isFirstHome,
      ownsOtherHome: hasOtherHome,
    });

    const { stampDutyPurchase, stampDutyRelief } = calculateStampDutyPurchase({
      price: propertyPrice,
      age,
      propertyUse,
      firstHome: isFirstHome,
      ownsOtherHome: hasOtherHome,
    });

    const mortgageStampDuty = calculateStampDutyMortgage(
      assumedLoanAmount,
      hasFinancing
    );

    const notary = estimateNotaryAndRegistry();
    const legalFees = estimateLegalFees(propertyPrice);
    const bankFees = estimateBankFees(assumedLoanAmount, hasFinancing);

    const totalExtraCosts =
      imt +
      stampDutyPurchase +
      mortgageStampDuty +
      notary +
      legalFees +
      bankFees;

    const totalPurchaseCost = propertyPrice + totalExtraCosts;

    return {
      propertyPrice,
      deposit,
      assumedLoanAmount,
      imt,
      imtRelief,
      stampDutyPurchase,
      stampDutyRelief,
      mortgageStampDuty,
      notary,
      legalFees,
      bankFees,
      totalExtraCosts,
      totalPurchaseCost,
      youngExemptionApplied: imtRelief > 0 || stampDutyRelief > 0,
    };
  }, [
    priceInput,
    depositInput,
    buyerAge,
    financing,
    firstHome,
    ownsOtherHome,
    propertyUse,
    region,
  ]);

  const usePropertyPrice = () => {
    if (linkedProperty?.price) {
      setPriceInput(String(linkedProperty.price));
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F9FA]">
        <section className="border-b border-[#E9ECEF] bg-[#1B365D] px-6 py-3 text-center text-white md:px-12">
          <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-2 text-sm font-medium">
            <Shield size={18} />
            <span>We help foreign buyers navigate Portugal.</span>
          </div>
        </section>

        <section className="px-6 py-14 md:px-12 md:py-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1B365D]">
                  <Calculator size={15} />
                  True Cost Calculator
                </div>

                <h1 className="max-w-[760px] text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-[#0F2340] md:text-[54px]">
                  What Will It Actually Cost?
                </h1>

                <p className="mt-5 max-w-[760px] text-[18px] leading-8 text-[#4B5563]">
                  The listing price is only the start. This calculator estimates
                  the real amount you may need to complete the purchase,
                  including taxes, legal fees, bank costs, and closing expenses.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#calculator"
                    className="inline-flex items-center justify-center rounded-[16px] bg-[#C9A227] px-6 py-3.5 text-[15px] font-semibold text-[#0F2340] transition hover:bg-[#E5C766]"
                  >
                    Calculate Total Costs
                  </a>

                  <Link
                    href="/find-professionals/lawyers"
                    className="inline-flex items-center justify-center rounded-[16px] border border-[#D7DCE2] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#1B365D] transition hover:border-[#1B365D]"
                  >
                    Find a Lawyer
                  </Link>
                </div>

                <div className="mt-8 flex flex-col gap-3 text-[15px] text-[#4B5563] md:flex-row md:flex-wrap md:gap-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-[#2E7D32]" />
                    <span>URL updates automatically</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-[#2E7D32]" />
                    <span>Pre-filled from property data</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-[#2E7D32]" />
                    <span>More realistic Portuguese tax estimate</span>
                  </div>
                </div>

                {linkedProperty && (
                  <div className="mt-8 rounded-[22px] border border-[#E5E7EB] bg-white p-5 shadow-[0_8px_24px_rgba(15,35,64,0.05)]">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#1B365D] text-white">
                          <Building2 size={20} />
                        </div>

                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#1B365D]">
                            Linked property
                          </p>
                          <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#0F2340]">
                            {linkedProperty.title}
                          </h2>

                          <div className="mt-2 flex flex-wrap items-center gap-4 text-[14px] text-[#4B5563]">
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin size={15} />
                              {linkedProperty.location}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Home size={15} />
                              {linkedProperty.propertyType}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B365D]">
                              <Euro size={15} />
                              {formatCurrency(linkedProperty.price)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={usePropertyPrice}
                        className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-[#D7DCE2] bg-[#F8F9FA] px-4 py-3 text-[14px] font-semibold text-[#1B365D] transition hover:border-[#1B365D] hover:bg-white"
                      >
                        <RefreshCcw size={16} />
                        Use property price
                      </button>
                    </div>
                  </div>
                )}

                {loadingProperty && (
                  <div className="mt-4 inline-flex items-center gap-2 text-[14px] text-[#4B5563]">
                    <Loader2 size={16} className="animate-spin" />
                    Loading property from Supabase...
                  </div>
                )}
              </div>

              <SectionCard className="overflow-hidden">
                <div className="bg-gradient-to-br from-[#1B365D] via-[#163050] to-[#0F2340] px-6 py-6 text-white md:px-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/10 text-white">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#E5C766]">
                        Live estimate
                      </p>
                      <h2 className="text-[22px] font-semibold tracking-[-0.02em]">
                        Total purchase snapshot
                      </h2>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-[14px] text-white/70">Estimated total cost</p>
                    <p className="mt-1 text-[38px] font-bold tracking-[-0.03em]">
                      {formatCurrency(calculations.totalPurchaseCost)}
                    </p>
                  </div>
                </div>

                <div className="bg-white p-6 md:p-7">
                  <div className="space-y-4">
                    <ResultRow
                      label="Property price"
                      value={formatCurrency(calculations.propertyPrice)}
                    />
                    <div className="h-px bg-[#E9ECEF]" />

                    <ResultRow label="IMT" value={formatCurrency(calculations.imt)} />
                    <ResultRow
                      label="Stamp duty (purchase)"
                      value={formatCurrency(calculations.stampDutyPurchase)}
                    />
                    <ResultRow
                      label="Stamp duty (mortgage)"
                      value={formatCurrency(calculations.mortgageStampDuty)}
                    />
                    <ResultRow
                      label="Notary & registry"
                      value={formatCurrency(calculations.notary)}
                    />
                    <ResultRow
                      label="Legal fees"
                      value={formatCurrency(calculations.legalFees)}
                    />
                    <ResultRow
                      label="Bank fees"
                      value={formatCurrency(calculations.bankFees)}
                    />

                    <div className="h-px bg-[#E9ECEF]" />

                    <ResultRow
                      label="Extra costs total"
                      value={formatCurrency(calculations.totalExtraCosts)}
                    />
                    <ResultRow
                      label="Total purchase cost"
                      value={formatCurrency(calculations.totalPurchaseCost)}
                      strong
                    />
                  </div>

                  {calculations.youngExemptionApplied && (
                    <div className="mt-6 rounded-[16px] border border-[#D1FADF] bg-[#ECFDF3] p-4">
                      <p className="text-[14px] font-semibold text-[#067647]">
                        Youth exemption estimated:
                        {" "}
                        {formatCurrency(
                          calculations.imtRelief + calculations.stampDutyRelief
                        )}
                      </p>
                    </div>
                  )}
                </div>
              </SectionCard>
            </div>
          </div>
        </section>

        <section id="calculator" className="px-6 pb-14 md:px-12">
          <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <SectionCard className="p-7 md:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1B365D]">
                Inputs
              </p>
              <h2 className="mt-3 text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#0F2340]">
                Set the scenario
              </h2>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <FieldShell>
                  <InputLabel>Property price</InputLabel>
                  <input
                    type="text"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    placeholder="500000"
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#1B365D]"
                  />
                </FieldShell>

                <FieldShell>
                  <InputLabel>Deposit</InputLabel>
                  <input
                    type="text"
                    value={depositInput}
                    onChange={(e) => setDepositInput(e.target.value)}
                    placeholder="100000"
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#1B365D]"
                  />
                </FieldShell>

                <FieldShell>
                  <InputLabel>Property use</InputLabel>
                  <select
                    value={propertyUse}
                    onChange={(e) => setPropertyUse(e.target.value as PropertyUse)}
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] text-[#4B5563] outline-none transition focus:border-[#1B365D]"
                  >
                    <option value="primary_residence">Primary residence</option>
                    <option value="secondary_home">Second home</option>
                    <option value="investment">Investment</option>
                  </select>
                </FieldShell>

                <FieldShell>
                  <InputLabel>Region</InputLabel>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as Region)}
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] text-[#4B5563] outline-none transition focus:border-[#1B365D]"
                  >
                    <option value="mainland">Mainland Portugal</option>
                    <option value="madeira_azores">Madeira / Azores</option>
                  </select>
                </FieldShell>

                <FieldShell>
                  <InputLabel>Buyer age</InputLabel>
                  <input
                    type="number"
                    value={buyerAge}
                    onChange={(e) => setBuyerAge(e.target.value)}
                    placeholder="35"
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] outline-none transition focus:border-[#1B365D]"
                  />
                </FieldShell>

                <FieldShell>
                  <InputLabel>Financing</InputLabel>
                  <select
                    value={financing}
                    onChange={(e) => setFinancing(e.target.value)}
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] text-[#4B5563] outline-none transition focus:border-[#1B365D]"
                  >
                    <option value="yes">Yes, with mortgage</option>
                    <option value="no">No, cash purchase</option>
                  </select>
                </FieldShell>

                <FieldShell>
                  <InputLabel>First home?</InputLabel>
                  <select
                    value={firstHome}
                    onChange={(e) => setFirstHome(e.target.value)}
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] text-[#4B5563] outline-none transition focus:border-[#1B365D]"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </FieldShell>

                <FieldShell>
                  <InputLabel>Already own another home?</InputLabel>
                  <select
                    value={ownsOtherHome}
                    onChange={(e) => setOwnsOtherHome(e.target.value)}
                    className="w-full rounded-[16px] border border-[#D7DCE2] bg-[#FCFCFD] px-4 py-3.5 text-[15px] text-[#4B5563] outline-none transition focus:border-[#1B365D]"
                  >
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                  </select>
                </FieldShell>
              </div>

              <div className="mt-6 rounded-[18px] border border-[#E9ECEF] bg-[#F8F9FA] p-4">
                <div className="flex items-start gap-3">
                  <FileText className="mt-0.5 h-5 w-5 text-[#1B365D]" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#0F2340]">
                      Smart URL
                    </p>
                    <p className="mt-1 text-[13px] leading-6 text-[#4B5563]">
                      The URL updates automatically when inputs change, so this
                      calculation can be saved or shared easily.
                    </p>
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard className="p-7 md:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#1B365D]">
                Breakdown
              </p>
              <h2 className="mt-3 text-[28px] font-bold leading-[1.15] tracking-[-0.03em] text-[#0F2340]">
                Estimated total cost
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[18px] border border-[#E9ECEF] bg-[#F8F9FA] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1B365D] text-white">
                      <Landmark size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] text-[#6B7280]">IMT</p>
                      <p className="text-[20px] font-semibold text-[#0F2340]">
                        {formatCurrency(calculations.imt)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[18px] border border-[#E9ECEF] bg-[#F8F9FA] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1B365D] text-white">
                      <FileText size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] text-[#6B7280]">Stamp duty</p>
                      <p className="text-[20px] font-semibold text-[#0F2340]">
                        {formatCurrency(
                          calculations.stampDutyPurchase +
                            calculations.mortgageStampDuty
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[18px] border border-[#E9ECEF] bg-[#F8F9FA] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1B365D] text-white">
                      <Scale size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] text-[#6B7280]">Legal + registry</p>
                      <p className="text-[20px] font-semibold text-[#0F2340]">
                        {formatCurrency(
                          calculations.notary + calculations.legalFees
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[18px] border border-[#E9ECEF] bg-[#F8F9FA] p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#1B365D] text-white">
                      <Banknote size={18} />
                    </div>
                    <div>
                      <p className="text-[13px] text-[#6B7280]">Bank fees</p>
                      <p className="text-[20px] font-semibold text-[#0F2340]">
                        {formatCurrency(calculations.bankFees)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[20px] border border-[#E5E7EB] bg-[#FCFCFD] p-5">
                <div className="space-y-3">
                  <ResultRow
                    label="Property price"
                    value={formatCurrency(calculations.propertyPrice)}
                  />
                  <ResultRow
                    label="Deposit"
                    value={formatCurrency(calculations.deposit)}
                  />
                  <ResultRow
                    label="Estimated loan amount"
                    value={formatCurrency(calculations.assumedLoanAmount)}
                  />
                  <div className="h-px bg-[#E9ECEF]" />
                  <ResultRow
                    label="Total extra costs"
                    value={formatCurrency(calculations.totalExtraCosts)}
                  />
                  <ResultRow
                    label="Total purchase cost"
                    value={formatCurrency(calculations.totalPurchaseCost)}
                    strong
                  />
                </div>
              </div>

              {calculations.youngExemptionApplied && (
                <div className="mt-5 rounded-[16px] border border-[#D1FADF] bg-[#ECFDF3] p-4">
                  <p className="text-[14px] font-semibold text-[#067647]">
                    Young buyer relief estimated:
                    {" "}
                    {formatCurrency(
                      calculations.imtRelief + calculations.stampDutyRelief
                    )}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/tools/mortgage-calculator?price=${calculations.propertyPrice}`}
                  className="inline-flex items-center justify-center rounded-[16px] bg-[#1B365D] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#2A4A7A]"
                >
                  Check your budget
                </Link>

                <Link
                  href="/find-professionals/lawyers"
                  className="inline-flex items-center justify-center rounded-[16px] border border-[#D7DCE2] bg-white px-5 py-3 text-[15px] font-semibold text-[#1B365D] transition hover:border-[#1B365D]"
                >
                  Find a lawyer
                </Link>
              </div>
            </SectionCard>
          </div>
        </section>

        <section className="px-6 pb-20 md:px-12">
          <div className="mx-auto max-w-[1200px] rounded-[28px] bg-gradient-to-br from-[#1B365D] via-[#163050] to-[#0F2340] p-8 text-white shadow-[0_14px_40px_rgba(15,35,64,0.20)] md:p-10">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#E5C766]">
                  Next step
                </p>
                <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.03em]">
                  Now you know the real number
                </h2>
                <p className="mt-4 max-w-[700px] text-[16px] leading-8 text-white/85">
                  Once you understand the full purchase cost, you can move
                  forward with more confidence and better conversations with
                  mortgage brokers and lawyers.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/tools/mortgage-calculator"
                  className="inline-flex items-center justify-between rounded-[16px] bg-white px-5 py-4 text-[15px] font-semibold text-[#1B365D] transition hover:bg-[#F8F9FA]"
                >
                  Check my budget
                  <ChevronRight size={18} />
                </Link>

                <Link
                  href="/find-professionals/mortgage-brokers"
                  className="inline-flex items-center justify-between rounded-[16px] border border-white/20 bg-white/10 px-5 py-4 text-[15px] font-semibold text-white transition hover:bg-white/15"
                >
                  Talk to a broker
                  <ChevronRight size={18} />
                </Link>

                <Link
                  href="/find-professionals/lawyers"
                  className="inline-flex items-center justify-between rounded-[16px] border border-white/20 bg-white/10 px-5 py-4 text-[15px] font-semibold text-white transition hover:bg-white/15"
                >
                  Find a lawyer
                  <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}