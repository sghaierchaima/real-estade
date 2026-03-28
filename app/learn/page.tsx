import Link from "next/link";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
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

const successStories = [
  {
    id: 1,
    title: "From London to Cascais: Our Golden Visa Journey",
    excerpt:
      "How we navigated the Golden Visa process and found our dream beachfront property in just 4 months.",
    author: "Emma & John Williams",
    readTime: "8 min read",
    image: "/images/prop1.png",
    featured: true,
    category: "Golden Visa",
  },
  {
    id: 2,
    title: "Retiring to Lisbon: A Complete Guide",
    excerpt:
      "My experience relocating from San Francisco to Alfama and everything I learned about Portuguese life.",
    author: "Michael Chen",
    readTime: "6 min read",
    image: "/images/prop2.png",
    featured: true,
    category: "Retirement",
  },
  {
    id: 3,
    title: "Property Investment Success in Parque das Nações",
    excerpt:
      "How I achieved 12% annual ROI through strategic property investment in Lisbon's modern district.",
    author: "Sarah Martinez",
    readTime: "5 min read",
    image: "/images/prop3.png",
    featured: false,
    category: "Investment",
  },
];

const neighborhoods = [
  {
    id: 1,
    name: "Príncipe Real",
    price: "€5,200/m²",
    description:
      "Upscale, trendy neighborhood known for antique shops, designer boutiques, and elegant cafés.",
    image: "/images/home.jpg",
    highlights: ["Trendy cafes", "Designer shops", "Garden square"],
  },
  {
    id: 2,
    name: "Alfama",
    price: "€4,500/m²",
    description:
      "Historic district with winding streets, traditional Fado music, and authentic Lisbon charm.",
    image: "/images/prop4.png",
    highlights: ["Historic charm", "Fado music", "Castle views"],
  },
  {
    id: 3,
    name: "Cascais",
    price: "€4,800/m²",
    description:
      "Coastal town with beautiful beaches, marina, golf courses, and a premium lifestyle.",
    image: "/images/prop5.png",
    highlights: ["Beaches", "Marina", "Golf"],
  },
  {
    id: 4,
    name: "Chiado",
    price: "€5,800/m²",
    description:
      "Elegant district known for luxury shopping, theaters, historic cafés, and central city living.",
    image: "/images/prop6.png",
    highlights: ["Shopping", "Culture", "Theaters"],
  },
];

const educationArticles = [
  {
    id: 1,
    title: "Complete Guide to Buying Property in Portugal",
    excerpt:
      "Everything you need to know about the Portuguese property buying process from start to finish.",
    date: "Feb 20, 2026",
    readTime: "12 min read",
    image: "/images/prop7.png",
    category: "Buying Process",
  },
  {
    id: 2,
    title: "Golden Visa Requirements & Benefits 2026",
    excerpt:
      "Updated guide to Portugal's Golden Visa program including all requirements and recent changes.",
    date: "Feb 18, 2026",
    readTime: "10 min read",
    image: "/images/prop2.png",
    category: "Golden Visa",
  },
  {
    id: 3,
    title: "Portuguese Property Taxes: Complete Breakdown",
    excerpt:
      "Understand IMT, stamp duty, IMI, and all property-related taxes in Portugal.",
    date: "Feb 15, 2026",
    readTime: "8 min read",
    image: "/images/prop3.png",
    category: "Taxes & Fees",
  },
];

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#0F2340]">
      <Navbar />

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-[#1B365D] to-[#0F2340] py-16 text-white">
        <div className="absolute inset-0 opacity-40">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="container-page relative">
          <div className="mb-8 text-center">
            <h1 className="mb-4 text-4xl font-bold lg:text-5xl">
              Learn About Portugal Property
            </h1>
            <p className="mx-auto max-w-3xl text-xl text-gray-200">
              Success stories, neighborhood guides, and expert education from real buyers
            </p>
          </div>

          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles, guides, and stories..."
                className="h-14 w-full rounded-lg border border-gray-300 bg-white pl-12 pr-4 text-base text-gray-900 outline-none transition focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-12">
        {/* SUCCESS STORIES */}
        <section className="mb-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="mb-2 flex items-center gap-3 text-3xl font-bold text-[#111827]">
                <Trophy className="h-8 w-8 text-[#C9A227]" />
                Success Stories
              </h2>
              <p className="text-[#4B5563]">
                Real experiences from foreign buyers
              </p>
            </div>

            <Link
              href="/learn/success-stories"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-4 py-2 font-medium text-[#1B365D] transition hover:bg-[#F9FAFB]"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {successStories.map((story) => (
              <Link
                key={story.id}
                href={`/learn/success-stories/${story.id}`}
                className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  {story.featured && (
                    <span className="absolute left-3 top-3 rounded-md bg-[#C9A227] px-3 py-1 text-xs font-semibold text-white">
                      Featured
                    </span>
                  )}

                  <span className="absolute right-3 top-3 rounded-md bg-white/95 px-3 py-1 text-xs font-semibold text-[#111827]">
                    {story.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="mb-3 line-clamp-2 text-[18px] font-bold text-[#111827] transition group-hover:text-[#1B365D]">
                    {story.title}
                  </h3>

                  <p className="mb-4 line-clamp-2 text-sm leading-7 text-[#4B5563]">
                    {story.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-[#6B7280]">
                    <div className="flex items-center gap-2">
                      <Heart className="h-4 w-4" />
                      <span>{story.author}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4" />
                      <span>{story.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* NEIGHBORHOOD GUIDES */}
        <section className="mb-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="mb-2 flex items-center gap-3 text-3xl font-bold text-[#111827]">
                <MapPin className="h-8 w-8 text-[#C9A227]" />
                Neighborhood Guides
              </h2>
              <p className="text-[#4B5563]">
                Discover the best areas to live in Portugal
              </p>
            </div>

            <Link
              href="/learn/neighborhoods"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-4 py-2 font-medium text-[#1B365D] transition hover:bg-[#F9FAFB]"
            >
              Explore All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {neighborhoods.map((item) => (
              <Link
                key={item.id}
                href={`/learn/neighborhoods/${item.id}`}
                className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="mb-1 text-[20px] font-bold text-white">
                      {item.name}
                    </h3>
                    <p className="text-sm text-white/90">{item.price}</p>
                  </div>
                </div>

                <div className="p-4">
                  <p className="mb-3 line-clamp-2 text-sm text-[#4B5563]">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-md bg-[#C9A227] px-3 py-1 text-xs font-medium text-white"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* EDUCATION & GUIDES */}
        <section className="mb-16">
          <div className="mb-8">
            <h2 className="mb-2 flex items-center gap-3 text-3xl font-bold text-[#111827]">
              <GraduationCap className="h-8 w-8 text-[#C9A227]" />
              Education & Guides
            </h2>
            <p className="text-[#4B5563]">
              Expert insights and comprehensive guides
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {educationArticles.map((article) => (
              <Link
                key={article.id}
                href={`/learn/guides/${article.id}`}
                className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-3 top-3 rounded-md bg-[#1B365D] px-3 py-1 text-xs font-semibold text-white">
                    {article.category}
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
                      <Calendar className="h-4 w-4" />
                      <span>{article.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-xl bg-gradient-to-br from-[#1B365D] to-[#0F2340] px-6 py-16 text-center text-white md:px-10">
          <h2 className="mb-4 text-3xl font-bold">
            Ready to Start Your Property Journey?
          </h2>

          <p className="mx-auto mb-8 max-w-3xl text-xl text-[#E5E7EB]">
            Use our free tools and get matched with verified professionals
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