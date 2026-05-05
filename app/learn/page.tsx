"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import { supabase } from "@/app/lib/supabase";
import {
  ArrowRight,
  Calendar,
  Clock3,
  Heart,
  MapPin,
  Search,
  Trophy,
  GraduationCap,
} from "lucide-react";

type LearnArticle = {
  id: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  author: string | null;
  image_url: string | null;
  read_time: string | null;
  published_date: string | null;
  article_type: "success_story" | "guide" | "neighborhood_guide";
  featured: boolean | null;
};

export default function LearnPage() {
  const [articles, setArticles] = useState<LearnArticle[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [canSubmitStory, setCanSubmitStory] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    fetchArticles();
    checkBuyerRole();
  }, []);

  async function fetchArticles() {
    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("learn_articles")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setArticles((data || []) as LearnArticle[]);
    } catch (error) {
      console.error("LEARN DATA ERROR:", error);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }

  async function checkBuyerRole() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setIsLoggedIn(false);
      setCanSubmitStory(false);
      return;
    }

    setIsLoggedIn(true);

    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (error || !data) {
      setCanSubmitStory(false);
      return;
    }

    setCanSubmitStory(data.role === "buyer");
  }

  const filteredArticles = useMemo(() => {
    const q = search.toLowerCase().trim();

    if (!q) return articles;

    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(q) ||
        article.excerpt?.toLowerCase().includes(q) ||
        article.category?.toLowerCase().includes(q)
    );
  }, [articles, search]);

  const successStories = filteredArticles.filter(
    (a) => a.article_type === "success_story"
  );

  const neighborhoodGuides = filteredArticles.filter(
    (a) => a.article_type === "neighborhood_guide"
  );

  const educationArticles = filteredArticles.filter(
    (a) => a.article_type === "guide"
  );

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#0F2340]">
      <Navbar />

      <section className="relative bg-gradient-to-br from-[#1B365D] to-[#0F2340] py-16 text-white">
        <div className="container-page relative">
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold lg:text-5xl">
              Learn About Portugal Property
            </h1>

            <p className="mx-auto max-w-3xl text-xl text-gray-200">
              Dynamic success stories, neighborhood guides, and expert education.
            </p>
          </div>

          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search articles, guides, and stories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-14 w-full rounded-lg border border-gray-300 bg-white pl-12 pr-4 text-base text-gray-900 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
              />
            </div>

            <div className="mt-6 text-center">
              {canSubmitStory ? (
                <Link
                  href="/learn/submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C9A227] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#F9A825]"
                >
                  Share Your Buyer Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : isLoggedIn ? (
                <div className="rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm text-gray-200">
                  Only users with buyer role can submit success stories.
                </div>
              ) : (
                <div className="rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm text-gray-200">
                  Sign in as a buyer to share your success story.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        {loading ? (
          <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
            Loading content...
          </div>
        ) : (
          <>
            <ContentSection
              title="Success Stories"
              subtitle="Real experiences from buyers"
              icon={<Trophy className="h-8 w-8 text-[#C9A227]" />}
              articles={successStories}
              type="success-stories"
              cardType="story"
            />

            <ContentSection
              title="Neighborhood Guides"
              subtitle="Discover the best areas to live in Portugal"
              icon={<MapPin className="h-8 w-8 text-[#C9A227]" />}
              articles={neighborhoodGuides}
              type="neighborhoods"
              cardType="neighborhood"
            />

            <ContentSection
              title="Education & Guides"
              subtitle="Expert insights and comprehensive guides"
              icon={<GraduationCap className="h-8 w-8 text-[#C9A227]" />}
              articles={educationArticles}
              type="guides"
              cardType="guide"
            />
          </>
        )}

        <section className="rounded-xl bg-gradient-to-br from-[#1B365D] to-[#0F2340] px-6 py-16 text-center text-white md:px-10">
          <h2 className="mb-4 text-3xl font-bold">
            Ready to Start Your Property Journey?
          </h2>

          <p className="mx-auto mb-8 max-w-3xl text-xl text-[#E5E7EB]">
            Use our free tools and get matched with verified professionals.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/tools"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C9A227] px-6 py-3 text-lg font-medium text-white transition hover:bg-[#F9A825]"
            >
              Explore Free Tools
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/properties"
              className="inline-flex items-center justify-center rounded-lg border border-white px-6 py-3 text-lg font-medium text-white transition hover:bg-white/10"
            >
              Browse Properties
            </Link>
          </div>
        </section>
      </section>

      <Footer />
    </main>
  );
}

function ContentSection({
  title,
  subtitle,
  icon,
  articles,
  type,
  cardType,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  articles: LearnArticle[];
  type: string;
  cardType: "story" | "guide" | "neighborhood";
}) {
  if (articles.length === 0) return null;

  return (
    <section className="mb-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="mb-2 flex items-center gap-3 text-3xl font-bold text-[#111827]">
            {icon}
            {title}
          </h2>

          <p className="text-[#4B5563]">{subtitle}</p>
        </div>
      </div>

      <div
        className={
          cardType === "neighborhood"
            ? "grid gap-6 md:grid-cols-2 lg:grid-cols-4"
            : "grid gap-6 md:grid-cols-3"
        }
      >
        {articles.map((article) => (
          <Link
            key={article.id}
            href={`/learn/${type}/${article.id}`}
            className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div
              className={
                cardType === "neighborhood"
                  ? "relative aspect-square overflow-hidden"
                  : "relative aspect-[16/10] overflow-hidden"
              }
            >
              <img
                src={article.image_url || "/images/prop1.png"}
                alt={article.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              {article.featured && (
                <span className="absolute left-3 top-3 rounded-md bg-[#C9A227] px-3 py-1 text-xs font-semibold text-white">
                  Featured
                </span>
              )}

              <span className="absolute right-3 top-3 rounded-md bg-white/95 px-3 py-1 text-xs font-semibold text-[#111827]">
                {article.category || "Guide"}
              </span>
            </div>

            <div className="p-6">
              <h3 className="mb-3 line-clamp-2 text-[18px] font-bold text-[#111827] transition group-hover:text-[#1B365D]">
                {article.title}
              </h3>

              <p className="mb-4 line-clamp-2 text-sm leading-7 text-[#4B5563]">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between text-sm text-[#6B7280]">
                <div className="flex items-center gap-2">
                  {cardType === "story" ? (
                    <Heart className="h-4 w-4" />
                  ) : (
                    <Calendar className="h-4 w-4" />
                  )}

                  <span>
                    {cardType === "story"
                      ? article.author || "Buyer"
                      : article.published_date || "Updated"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4" />
                  <span>{article.read_time || "6 min read"}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}