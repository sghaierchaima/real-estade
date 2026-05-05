"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  Home,
  MapPin,
  Maximize,
  Share2,
  TrendingUp,
  Users,
  Calculator,
  Train,
  ShoppingBag,
  Trees,
  School,
  BarChart3,
} from "lucide-react";
import { supabase } from "@/app/lib/supabase";

type AmenityIcon = "metro" | "shop" | "park" | "school";

type PropertyRow = {
  id: string;
  title: string | null;
  location: string | null;
  price: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  property_type: string | null;
  construction_year: number | null;
  views?: number | null;
  description: string | null;
  featured?: boolean | null;
  image_urls: string[] | null;
  equipments: string[] | null;
  status: "draft" | "published";
};

type PropertyDetail = {
  id: string;
  title: string;
  location: string;
  city: string;
  rawPrice: number;
  price: string;
  pricePerSqm: string;
  beds: number;
  baths: number;
  area: number;
  type: string;
  yearBuilt: string;
  energyRating: string;
  views: number;
  description: string;
  goldenVisa: boolean;
  priceReduced: boolean;
  images: string[];
  features: string[];
  amenities: { name: string; distance: string; icon: AmenityIcon }[];
  financials: {
    propertyPrice: string;
    taxes: string;
    fees: string;
    totalCost: string;
    mortgageEstimate: string;
    mortgageDetails: string;
  };
};

type SimilarProperty = {
  id: string;
  title: string;
  location: string;
  price: string;
  image: string;
};

type TabType = "overview" | "features" | "location" | "financials";

function getFallbackImage() {
  return "/images/placeholder-property.png";
}

function getValidImages(images: string[] | null | undefined) {
  if (!Array.isArray(images) || images.length === 0) {
    return [getFallbackImage()];
  }

  const cleaned = images.filter(
    (url) => typeof url === "string" && url.trim().length > 0
  );

  return cleaned.length > 0 ? cleaned : [getFallbackImage()];
}

function formatCompactPrice(price: number) {
  if (price >= 1000000) {
    const value = price / 1000000;
    return `€${Number.isInteger(value) ? value : value.toFixed(1)}M`;
  }
  if (price >= 1000) {
    return `€${Math.round(price / 1000)}K`;
  }
  return `€${price}`;
}

function formatFullPrice(price: number) {
  return `€${price.toLocaleString()}`;
}

function estimateTaxes(price: number) {
  return Math.round(price * 0.06);
}

function estimateFees(price: number) {
  return Math.round(price * 0.01);
}

function estimateMortgage(price: number) {
  const principal = price * 0.8;
  const monthly = principal / 360;
  return `€${Math.round(monthly).toLocaleString()}/mo`;
}

function mapPropertyToDetail(row: PropertyRow): PropertyDetail {
  const price = Number(row.price || 0);
  const area = Number(row.area || 0);
  const taxes = estimateTaxes(price);
  const fees = estimateFees(price);
  const totalCost = price + taxes + fees;

  const location = row.location || "Portugal";
  const city = location.split(",")[0]?.trim() || "Portugal";

  return {
    id: row.id,
    title: row.title || "Untitled Property",
    location,
    city,
    rawPrice: price,
    price: formatCompactPrice(price),
    pricePerSqm:
      area > 0 ? `€${Math.round(price / area).toLocaleString()}/m²` : "N/A",
    beds: Number(row.bedrooms || 0),
    baths: Number(row.bathrooms || 0),
    area,
    type: row.property_type || "Property",
    yearBuilt: row.construction_year ? String(row.construction_year) : "N/A",
    energyRating: "A+",
    views: Number(row.views || 0),
    description:
      row.description ||
      "A beautiful property in Portugal with great potential for living or investment.",
    goldenVisa: true,
    priceReduced: false,
    images: getValidImages(row.image_urls),
    features: row.equipments?.length
      ? row.equipments
      : [
          "Private Balcony",
          "Fully Equipped Kitchen",
          "Air Conditioning",
          "Modern Finishes",
        ],
    amenities: [
      { name: "Metro Station", distance: "5 min walk", icon: "metro" },
      { name: "Supermarket", distance: "3 min walk", icon: "shop" },
      { name: "Public Garden", distance: "7 min walk", icon: "park" },
      {
        name: "International School",
        distance: "12 min drive",
        icon: "school",
      },
    ],
    financials: {
      propertyPrice: formatFullPrice(price),
      taxes: formatFullPrice(taxes),
      fees: formatFullPrice(fees),
      totalCost: formatFullPrice(totalCost),
      mortgageEstimate: estimateMortgage(price),
      mortgageDetails:
        "Estimated monthly payment based on 30-year mortgage, 20% deposit.",
    },
  };
}

function mapSimilarProperty(row: PropertyRow): SimilarProperty {
  return {
    id: row.id,
    title: row.title || "Untitled Property",
    location: row.location || "Portugal",
    price: formatCompactPrice(Number(row.price || 0)),
    image: getValidImages(row.image_urls)[0],
  };
}

export default function PropertyDetailsPage() {
  const params = useParams();
  const propertyId = params.id as string;

  const [property, setProperty] = useState<PropertyDetail | null>(null);
  const [similarProperties, setSimilarProperties] = useState<SimilarProperty[]>(
    []
  );
  const [loading, setLoading] = useState(true);

  const [currentImage, setCurrentImage] = useState(0);
  const [favorite, setFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const loadProperty = async () => {
      setLoading(true);

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", propertyId)
        .single();

      if (error || !data) {
        console.error("LOAD PROPERTY ERROR:", error);
        setProperty(null);
        setLoading(false);
        return;
      }

      const mapped = mapPropertyToDetail(data as PropertyRow);
      setProperty(mapped);

      const { data: similarData, error: similarError } = await supabase
        .from("properties")
        .select("*")
        .neq("id", propertyId)
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(3);

      if (!similarError && similarData) {
        setSimilarProperties(
          (similarData as PropertyRow[]).map(mapSimilarProperty)
        );
      } else {
        setSimilarProperties([]);
      }

      setCurrentImage(0);
      setLoading(false);
    };

    if (propertyId) {
      loadProperty();
    }
  }, [propertyId]);

  const totalImages = property?.images.length || 0;

  useEffect(() => {
    if (!property || totalImages <= 1 || isHovered) return;

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [property, totalImages, isHovered]);

  const prevImage = () => {
    if (!totalImages) return;
    setCurrentImage((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const nextImage = () => {
    if (!totalImages) return;
    setCurrentImage((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const currentAmenityIcon = (type: AmenityIcon) => {
    switch (type) {
      case "metro":
        return <Train className="h-5 w-5" />;
      case "shop":
        return <ShoppingBag className="h-5 w-5" />;
      case "park":
        return <Trees className="h-5 w-5" />;
      case "school":
        return <School className="h-5 w-5" />;
    }
  };

  const tabContent = useMemo(() => {
    if (!property) return null;

    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                Description
              </h3>
              <p className="leading-8 text-gray-700">{property.description}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard label="Property Type" value={property.type} />
              <InfoCard label="Year Built" value={property.yearBuilt} />
              <InfoCard label="Energy Rating" value={property.energyRating} />
              <InfoCard label="Views" value={String(property.views)} />
            </div>
          </div>
        );

      case "features":
        return (
          <div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">
              Property Features
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {property.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 text-[#2E7D32]" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "location":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Nearby Amenities
              </h3>
              <div className="space-y-3">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity.name}
                    className="flex items-center justify-between rounded-lg bg-gray-50 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B365D] text-white">
                        {currentAmenityIcon(amenity.icon)}
                      </div>
                      <span className="font-medium text-gray-900">
                        {amenity.name}
                      </span>
                    </div>
                    <span className="text-gray-600">{amenity.distance}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex h-96 items-center justify-center rounded-lg bg-gray-200 text-center">
              <div>
                <MapPin className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                <p className="font-medium text-gray-700">
                  Interactive Map Placeholder
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Property location and nearby amenities would appear here
                </p>
              </div>
            </div>
          </div>
        );

      case "financials":
        return (
          <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Cost Breakdown
              </h3>

              <div className="space-y-4">
                <CostRow
                  label="Property Price"
                  value={property.financials.propertyPrice}
                />
                <CostRow
                  label="Taxes & Duties"
                  value={property.financials.taxes}
                />
                <CostRow
                  label="Legal & Notary Fees"
                  value={property.financials.fees}
                />
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <span className="text-lg font-semibold text-gray-900">
                    Total Estimated Cost
                  </span>
                  <span className="text-2xl font-bold text-[#1B365D]">
                    {property.financials.totalCost}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-[#1B365D] to-[#0F2340] p-6 text-white">
              <h3 className="mb-2 text-xl font-semibold">
                Mortgage Estimate
              </h3>
              <div className="mb-2 text-5xl font-bold">
                {property.financials.mortgageEstimate}
              </div>
              <p className="mb-6 text-gray-300">
                {property.financials.mortgageDetails}
              </p>

              <Link
                href={`/tools/mortgage-calculator?price=${property.rawPrice}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C9A227] px-6 py-3 font-medium text-white transition hover:bg-[#F9A825]"
              >
                <Calculator className="h-5 w-5" />
                Use Mortgage Calculator
              </Link>
            </div>
          </div>
        );
    }
  }, [activeTab, property]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F8F9FA] text-[#0F2340]">
        <Navbar />
        <div className="container-page py-20 text-center text-gray-600">
          Loading property...
        </div>
        <Footer />
      </main>
    );
  }

  if (!property) {
    return (
      <main className="min-h-screen bg-[#F8F9FA] text-[#0F2340]">
        <Navbar />
        <div className="container-page py-20 text-center">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            Property not found
          </h2>
          <p className="mb-6 text-gray-600">
            The property you are looking for does not exist.
          </p>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B365D] px-5 py-3 font-medium text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Properties
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#0F2340]">
      <Navbar />

      <section
        className="relative h-[60vh] overflow-hidden bg-black xl:h-[70vh]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          key={currentImage}
          src={property.images[currentImage]}
          alt={property.title}
          className="h-full w-full animate-[fadeIn_.5s_ease] object-cover"
          onError={(e) => {
            e.currentTarget.src = getFallbackImage();
          }}
        />

        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:scale-105 hover:bg-white"
        >
          <ChevronLeft className="h-6 w-6 text-gray-900" />
        </button>

        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:scale-105 hover:bg-white"
        >
          <ChevronRight className="h-6 w-6 text-gray-900" />
        </button>

        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {property.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              className={`h-2 rounded-full transition-all ${
                currentImage === index
                  ? "w-8 bg-white"
                  : "w-2 bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        <div className="absolute right-6 top-6 flex gap-3">
          <button
            onClick={() => setFavorite((prev) => !prev)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:scale-105 hover:bg-white"
          >
            <Heart
              className={`h-6 w-6 ${
                favorite ? "fill-red-500 text-red-500" : "text-gray-900"
              }`}
            />
          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 backdrop-blur transition hover:scale-105 hover:bg-white">
            <Share2 className="h-6 w-6 text-gray-900" />
          </button>
        </div>

        <div className="absolute left-6 top-6 flex gap-2">
          {property.goldenVisa && (
            <span className="inline-flex rounded-md bg-[#C9A227] px-3 py-1 text-sm font-semibold text-white">
              Golden Visa Eligible
            </span>
          )}

          {property.priceReduced && (
            <span className="inline-flex items-center gap-1 rounded-md bg-red-500 px-3 py-1 text-sm font-semibold text-white">
              <TrendingUp className="h-3 w-3 rotate-180" />
              Price Reduced
            </span>
          )}
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="animate-[slideInUp_.5s_ease-out] space-y-8">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#1B365D] transition hover:bg-[#1B365D]/5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Properties
            </Link>

            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="flex-1">
                <h1 className="mb-2 text-3xl font-bold text-gray-900 lg:text-4xl">
                  {property.title}
                </h1>
                <div className="flex items-center gap-2 text-lg text-gray-600">
                  <MapPin className="h-5 w-5" />
                  <span>{property.location}</span>
                </div>
              </div>

              <div className="text-left lg:text-right">
                <div className="mb-1 text-4xl font-bold text-[#1B365D]">
                  {property.price}
                </div>
                <div className="text-sm text-gray-500">
                  {property.pricePerSqm}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 border-y border-gray-200 py-4">
              <QuickStat
                icon={<BedDouble className="h-5 w-5 text-gray-400" />}
                text={`${property.beds} Bedrooms`}
              />
              <QuickStat
                icon={<Bath className="h-5 w-5 text-gray-400" />}
                text={`${property.baths} Bathrooms`}
              />
              <QuickStat
                icon={<Maximize className="h-5 w-5 text-gray-400" />}
                text={`${property.area}m²`}
              />
              <QuickStat
                icon={<Home className="h-5 w-5 text-gray-400" />}
                text={property.type}
              />
            </div>

            <div className="overflow-hidden rounded-xl bg-white">
              <div className="flex overflow-x-auto border-b border-gray-200">
                <TabButton
                  active={activeTab === "overview"}
                  onClick={() => setActiveTab("overview")}
                  label="Overview"
                />
                <TabButton
                  active={activeTab === "features"}
                  onClick={() => setActiveTab("features")}
                  label="Features"
                />
                <TabButton
                  active={activeTab === "location"}
                  onClick={() => setActiveTab("location")}
                  label="Location"
                />
                <TabButton
                  active={activeTab === "financials"}
                  onClick={() => setActiveTab("financials")}
                  label="Financials"
                />
              </div>

              <div className="p-6">{tabContent}</div>
            </div>

            <section className="mt-16">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-3xl font-bold text-gray-900">
                  Similar Properties
                </h2>
                <Link
                  href="/properties"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 font-medium text-[#1B365D] transition hover:bg-gray-50"
                >
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {similarProperties.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-[2px] hover:shadow-lg"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="aspect-[4/3] w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = getFallbackImage();
                      }}
                    />
                    <div className="p-4">
                      <h3 className="mb-2 text-lg font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <div className="mb-3 flex items-center gap-1 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        {item.location}
                      </div>
                      <div className="text-2xl font-bold text-[#1B365D]">
                        {item.price}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="animate-[slideInUp_.6s_ease-out] space-y-6">
            <div className="sticky top-24 rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">
                Interested in this property?
              </h3>

              <div className="mb-6 space-y-3">
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-4 py-3 font-medium text-white transition hover:bg-[#0F2340]">
                  <Calendar className="h-5 w-5" />
                  Schedule Viewing
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-transparent px-4 py-3 font-medium text-[#1B365D] transition hover:bg-gray-50">
                  <Users className="h-5 w-5" />
                  Contact Agent
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-transparent px-4 py-3 font-medium text-[#1B365D] transition hover:bg-gray-50">
                  <FileText className="h-5 w-5" />
                  Request Details
                </button>
              </div>

              <div className="mb-6 space-y-4 border-t border-gray-200 pt-6">
                <SidebarToolLink
                  href={`/tools/mortgage-calculator?price=${property.rawPrice}`}
                  icon={<Calculator className="h-5 w-5 text-[#1B365D]" />}
                  label="Mortgage Calculator"
                />
                <SidebarToolLink
                  href={`/tools/true-cost-calculator?price=${property.rawPrice}&propertyId=${property.id}`}
                  icon={<Calculator className="h-5 w-5 text-[#1B365D]" />}
                  label="True Cost Calculator"
                />
                <SidebarToolLink
                  href={`/tools/property-valuation?propertyId=${property.id}&askingPrice=${property.rawPrice}`}
                  icon={<BarChart3 className="h-5 w-5 text-[#1B365D]" />}
                  label="Property Valuation"
                />
                <SidebarToolLink
                  href="/properties"
                  icon={<TrendingUp className="h-5 w-5 text-[#1B365D]" />}
                  label="Compare Properties"
                />
                <SidebarToolLink
                  href={`/tools/price-checker?askingPrice=${property.rawPrice}&size=${property.area}&location=${encodeURIComponent(property.location)}`}
                  icon={<TrendingUp className="h-5 w-5 text-[#1B365D]" />}
                  label="Price Checker"
                />
              </div>

              <div className="flex items-start gap-3 rounded-lg bg-gradient-to-br from-[#1B365D]/5 to-[#C9A227]/5 p-4">
                <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#2E7D32]" />
                <div>
                  <strong className="mb-1 block text-sm font-semibold text-gray-900">
                    Golden Visa Eligible
                  </strong>
                  <p className="text-sm leading-6 text-gray-700">
                    This property qualifies for Portugal&apos;s Golden Visa
                    program and may be suitable for residency-by-investment
                    buyers.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function QuickStat({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2 font-medium text-gray-700">
      {icon}
      <span>{text}</span>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex-1 whitespace-nowrap px-6 py-4 text-sm font-medium transition ${
        active
          ? "border-b-2 border-[#1B365D] text-[#1B365D]"
          : "border-b-2 border-transparent text-gray-500 hover:bg-[#1B365D]/5 hover:text-[#1B365D]"
      }`}
    >
      {label}
    </button>
  );
}

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg bg-gray-50 p-4">
      <div className="mb-1 text-sm text-gray-500">{label}</div>
      <div className="font-semibold text-gray-900">{value}</div>
    </div>
  );
}

function CostRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-700">{label}</span>
      <span className="font-semibold text-gray-900">{value}</span>
    </div>
  );
}

function SidebarToolLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-lg bg-gray-50 p-4 transition hover:bg-gray-100"
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-medium text-gray-900">{label}</span>
      </div>
      <ArrowRight className="h-5 w-5 text-gray-400" />
    </Link>
  );
}