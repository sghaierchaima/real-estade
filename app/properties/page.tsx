"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import {
  Bath,
  BedDouble,
  Eye,
  Heart,
  MapPin,
  Maximize,
  Search,      
  SlidersHorizontal,
  TrendingUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { supabase } from "@/app/lib/supabase";

type Property = {
  id: string;
  title: string;
  location: string | null;
  price: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  views?: number | null;
  image_urls: string[] | null;
  featured?: boolean | null;
  property_type: string | null;
  status: "draft" | "published";
};

type PropertyCardData = {
  id: string;
  title: string;
  location: string;
  price: number;
  priceLabel: string;
  beds: number;
  baths: number;
  area: number;
  views: number;
  image: string;
  featured?: boolean;
  goldenVisa?: boolean;
  trend: "up" | "down";
  trendValue: string;
  type: "Apartment" | "House" | "Villa" | "Penthouse";
};

function getFirstValidImage(imageUrls: string[] | null | undefined): string {
  if (!Array.isArray(imageUrls) || imageUrls.length === 0) {
    return "/images/placeholder-property.png";
  }

  const valid = imageUrls.find(
    (url) => typeof url === "string" && url.trim().length > 0
  );

  return valid || "/images/placeholder-property.png";
}

function formatPriceLabel(price: number) {
  if (price >= 1000000) {
    const value = price / 1000000;
    return `€${Number.isInteger(value) ? value : value.toFixed(1)}M`;
  }

  if (price >= 1000) {
    return `€${Math.round(price / 1000)}K`;
  }

  return `€${price}`;
}

function mapPropertyToCard(property: Property): PropertyCardData {
  const allowedTypes = ["Apartment", "House", "Villa", "Penthouse"] as const;

  const safeType = allowedTypes.includes(
    property.property_type as (typeof allowedTypes)[number]
  )
    ? (property.property_type as PropertyCardData["type"])
    : "Apartment";

  return {
    id: property.id,
    title: property.title || "Untitled Property",
    location: property.location || "Portugal",
    price: Number(property.price || 0),
    priceLabel: formatPriceLabel(Number(property.price || 0)),
    beds: Number(property.bedrooms || 0),
    baths: Number(property.bathrooms || 0),
    area: Number(property.area || 0),
    views: Number(property.views || 0),
    image: getFirstValidImage(property.image_urls),
    featured: Boolean(property.featured),
    goldenVisa: true,
    trend: "up",
    trendValue: "1.8%",
    type: safeType,
  };
}

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [propertyType, setPropertyType] = useState("all");
  const [goldenVisaOnly, setGoldenVisaOnly] = useState(false);
  const [selectedBedrooms, setSelectedBedrooms] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("LOAD PUBLIC PROPERTIES ERROR:", error);
      setProperties([]);
    } else {
      setProperties((data ?? []) as Property[]);
    }

    setLoading(false);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleBedroom = (bed: number) => {
    setSelectedBedrooms((prev) =>
      prev.includes(bed) ? prev.filter((b) => b !== bed) : [...prev, bed]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setPropertyType("all");
    setGoldenVisaOnly(false);
    setSelectedBedrooms([]);
    setSortBy("featured");
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    let result = properties.map(mapPropertyToCard);

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (property) =>
          property.title.toLowerCase().includes(q) ||
          property.location.toLowerCase().includes(q)
      );
    }

    if (propertyType !== "all") {
      result = result.filter((property) => property.type === propertyType);
    }

    if (goldenVisaOnly) {
      result = result.filter((property) => property.goldenVisa);
    }

    if (selectedBedrooms.length > 0) {
      result = result.filter((property) => {
        return selectedBedrooms.some((bed) => {
          if (bed === 5) return property.beds >= 5;
          return property.beds === bed;
        });
      });
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result.sort((a, b) => b.views - a.views);
        break;
      default:
        result.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
        );
        break;
    }

    return result;
  }, [properties, search, propertyType, goldenVisaOnly, selectedBedrooms, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, propertyType, goldenVisaOnly, selectedBedrooms, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProperties = filteredProperties.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <main className="min-h-screen bg-white text-[#0F2340]">
      <Navbar />

      <section className="relative bg-gradient-to-br from-[#1B365D] to-[#0F2340] py-16 text-white">
        <div className="absolute inset-0 opacity-40">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <div className="container-page relative">
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold lg:text-5xl">
              Find Your Dream Property in Portugal
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-gray-200">
              Browse {properties.length}+ premium properties from verified listings
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by location, neighborhood, or property name..."
                  className="h-14 w-full rounded-lg border border-gray-300 bg-white pl-12 pr-4 text-base text-gray-900 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                />
              </div>

              <button
                onClick={() => setShowFilters((prev) => !prev)}
                className={`flex h-14 items-center justify-center gap-2 rounded-lg border px-6 text-base font-medium transition ${
                  showFilters
                    ? "border-[#C9A227] bg-[#C9A227] text-white"
                    : "border-gray-300 bg-white text-[#1B365D] hover:bg-gray-50"
                }`}
              >
                <SlidersHorizontal className="h-5 w-5" />
                Filters
                {(goldenVisaOnly || selectedBedrooms.length > 0 || propertyType !== "all") && (
                  <span className="ml-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-2 text-xs font-semibold text-[#C9A227]">
                    {
                      [
                        goldenVisaOnly ? 1 : 0,
                        selectedBedrooms.length,
                        propertyType !== "all" ? 1 : 0,
                      ].reduce((a, b) => a + b, 0)
                    }
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {showFilters && (
        <section className="overflow-hidden border-b border-gray-200 bg-white">
          <div className="container-page py-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-3 block text-sm font-medium text-gray-700">
                  Price Range
                </label>
                <div className="flex flex-col gap-4">
                  <input
                    type="range"
                    min="0"
                    max="3000000"
                    step="50000"
                    className="w-full accent-[#1B365D]"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>€0K</span>
                    <span>€3M+</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-gray-700">
                  Property Type
                </label>
                <div className="relative">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="h-10 w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 text-sm text-gray-900 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
                  >
                    <option value="all">All Types</option>
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-gray-700">
                  Bedrooms
                </label>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5].map((bed) => {
                    const active = selectedBedrooms.includes(bed);
                    return (
                      <button
                        key={bed}
                        onClick={() => toggleBedroom(bed)}
                        className={`h-9 rounded-lg border px-4 text-sm font-medium transition ${
                          active
                            ? "border-[#1B365D] bg-[#1B365D] text-white"
                            : "border-gray-300 bg-white text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                        }`}
                      >
                        {bed === 5 ? "5+" : bed}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-medium text-gray-700">
                  Additional
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={goldenVisaOnly}
                    onChange={(e) => setGoldenVisaOnly(e.target.checked)}
                    className="h-5 w-5 rounded border-gray-300 accent-[#1B365D]"
                  />
                  <span className="text-sm text-gray-700">Golden Visa Eligible Only</span>
                </label>
              </div>
            </div>

            <div className="mt-4 border-t border-gray-200 pt-4">
              <button
                onClick={clearFilters}
                className="inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium text-[#1B365D] transition hover:bg-[#1B365D]/5"
              >
                Clear all filters
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="container-page py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="mb-1 text-2xl font-bold text-gray-900">
              {loading ? "Loading..." : `${filteredProperties.length} Properties Found`}
            </h2>
            <p className="text-base text-gray-600">
              Showing all available properties matching your criteria
            </p>
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 w-48 appearance-none rounded-lg border border-gray-300 bg-white px-4 text-sm text-gray-900 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="popular">Most Popular</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-600">Loading properties...</div>
        ) : filteredProperties.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              No properties found
            </h3>
            <p className="mb-6 text-gray-600">
              Try adjusting your filters or search criteria
            </p>
            <button onClick={clearFilters} className="btn-navy">
              Clear All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {paginatedProperties.map((property, index) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  favorite={favorites.includes(property.id)}
                  onToggleFavorite={() => toggleFavorite(property.id)}
                  style={{ animationDelay: `${index * 0.05}s` }}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm md:flex-row md:items-center md:justify-between">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1}-
                  {Math.min(startIndex + itemsPerPage, filteredProperties.length)} of{" "}
                  {filteredProperties.length} properties
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 text-sm font-medium text-[#1B365D] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-semibold transition ${
                          currentPage === page
                            ? "bg-[#1B365D] text-white"
                            : "border border-gray-300 bg-white text-[#1B365D] hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 text-sm font-medium text-[#1B365D] transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      <Footer />
    </main>
  );
}

function PropertyCard({
  property,
  favorite,
  onToggleFavorite,
  style,
}: {
  property: PropertyCardData;
  favorite: boolean;
  onToggleFavorite: () => void;
  style?: React.CSSProperties;
}) {
  const [imgSrc, setImgSrc] = useState(property.image);

  useEffect(() => {
    setImgSrc(property.image);
  }, [property.image]);

  return (
    <div
      style={style}
      className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 animate-[fadeInUp_.3s_ease-out] hover:-translate-y-[2px] hover:shadow-xl"
    >
      <Link href={`/properties/${property.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={imgSrc}
            alt={property.title}
            className="h-full w-full object-cover transition duration-500 hover:scale-110"
            onError={() => setImgSrc("/images/placeholder-property.png")}
          />

          <div className="absolute left-3 top-3 flex gap-2">
            {property.featured && (
              <span className="inline-flex rounded-md bg-[#C9A227] px-3 py-1 text-xs font-semibold text-white">
                Featured
              </span>
            )}
            {property.goldenVisa && (
              <span className="inline-flex rounded-md bg-white/95 px-3 py-1 text-xs font-semibold text-[#1B365D]">
                Golden Visa
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleFavorite();
            }}
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 backdrop-blur transition hover:scale-110"
          >
            <Heart
              className={`h-5 w-5 ${
                favorite ? "fill-red-500 text-red-500" : "text-gray-600"
              }`}
            />
          </button>

          <span
            className={`absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-md px-3 py-1 text-xs font-semibold text-white ${
              property.trend === "up" ? "bg-emerald-500" : "bg-red-500"
            }`}
          >
            <TrendingUp
              className={`h-3 w-3 ${property.trend === "down" ? "rotate-180" : ""}`}
            />
            {property.trendValue}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/properties/${property.id}`}>
          <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-gray-900 transition hover:text-[#1B365D]">
            {property.title}
          </h3>
        </Link>

        <div className="mb-3 flex items-center gap-1 text-sm text-gray-600">
          <MapPin className="h-4 w-4" />
          <span>{property.location}</span>
        </div>

        <div className="mb-4 border-b border-gray-100 pb-4">
          <div className="flex gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <BedDouble className="h-4 w-4" />
              <span>{property.beds}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.baths}</span>
            </div>
            <div className="flex items-center gap-1">
              <Maximize className="h-4 w-4" />
              <span>{property.area}m²</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="mb-1 text-4xl font-bold text-[#1B365D]">
              {property.priceLabel}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Eye className="h-3 w-3" />
              {property.views} views
            </div>
          </div>

          <Link
            href={`/properties/${property.id}`}
            className="inline-flex items-center justify-center rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0F2340]"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}