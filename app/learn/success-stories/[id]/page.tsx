import Navbar from  "../../../components/layout/navbar";;
import Footer from "../../../components/layout/footer";
import { ArrowLeft, Calendar, Clock, MapPin, Home, TrendingUp, Star, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function StoryDetailPage() {
  return (
    <main className="bg-[#F8F9FA] text-[#0F2340]">
      <Navbar />

      {/* BACK */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <Link
            href="/learn"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-[#1B365D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Content Hub
          </Link>
        </div>
      </div>

      {/* HERO */}
      <div className="relative h-[400px] lg:h-[500px] overflow-hidden">
        <img
          src="/images/prop1.png"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

        {/* badge */}
        <div className="absolute top-6 left-6">
          <span className="bg-[#C9A227] text-white px-4 py-1 rounded-md text-sm font-semibold">
            Golden Visa
          </span>
        </div>

        {/* content */}
        <div className="absolute bottom-0 w-full p-6 lg:p-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
              From London to Cascais: Our Golden Visa Journey
            </h1>

            <div className="flex flex-wrap gap-4 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Feb 15, 2026
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                8 min read
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Cascais, Portugal
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto px-4 py-12">

        {/* AUTHOR */}
        <div className="flex items-center gap-4 bg-gradient-to-br from-[#F8F9FA] to-white border rounded-xl p-6 mb-12">
          <img
            src="/images/hero2.jpg"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#C9A227]"
          />

          <div className="flex-1">
            <p className="font-bold text-lg">Emma & John Williams</p>
            <p className="text-sm text-gray-500">
              From UK • Now living in Cascais
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[#C9A227] font-semibold">
            ❤️ Verified Buyer
          </div>
        </div>

        {/* STATS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Home, value: "€485K", label: "Purchase Price" },
            { icon: Clock, value: "4 Months", label: "Time" },
            { icon: TrendingUp, value: "€520K", label: "Value Now" },
            { icon: Star, value: "10/10", label: "Satisfaction" },
          ].map((s, i) => (
            <div key={i} className="bg-white border rounded-xl p-4 text-center hover:shadow-md">
              <s.icon className="mx-auto mb-2 text-[#1B365D]" />
              <p className="font-bold text-xl">{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>

        {/* INTRO */}
        <p className="text-lg text-gray-700 leading-8 mb-12">
          After years of dreaming about life in Portugal, we finally took the leap...
        </p>

        {/* CHALLENGE */}
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-xl mb-10">
          <h2 className="font-bold text-xl mb-3">The Challenge</h2>
          <p className="text-gray-700 leading-7">
            Navigating a foreign property market while working in London...
          </p>
        </div>

        {/* SOLUTION */}
        <div className="bg-blue-50 border-l-4 border-[#1B365D] p-6 rounded-xl mb-10">
          <h2 className="font-bold text-xl mb-3">
            The TrustedBuildr Solution
          </h2>
          <p className="text-gray-700 leading-7">
            TrustedBuildr changed everything. Within days...
          </p>
        </div>

        {/* TIMELINE */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Our Journey Timeline</h2>

          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#1B365D] text-white flex items-center justify-center font-bold">
                1
              </div>
              <div className="w-[2px] flex-1 bg-gray-300 mt-2" />
            </div>

            <div>
              <p className="text-[#C9A227] text-sm font-semibold">Month 1</p>
              <h3 className="font-bold text-lg">Discovery & Planning</h3>
              <p className="text-gray-600">
                Started researching and planning...
              </p>
            </div>
          </div>
        </div>

        {/* QUOTE */}
        <div className="bg-gradient-to-br from-[#1B365D] to-[#0F2340] text-white p-8 rounded-xl mb-12">
          <p className="italic text-xl mb-4">
            "TrustedBuildr didn't just help us buy a property—they changed our lives."
          </p>
          <p className="text-[#C9A227] font-semibold">
            — Emma & John Williams
          </p>
        </div>

        {/* OUTCOME */}
        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-xl mb-10">
          <h2 className="flex items-center gap-2 font-bold text-xl mb-3">
            <CheckCircle className="text-green-500" />
            The Outcome
          </h2>
          <p className="text-gray-700 leading-7">
            Four months later, we own a beautiful apartment...
          </p>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-[#1B365D] to-[#0F2340] text-white p-10 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-4">
            Ready to Start Your Own Success Story?
          </h2>

          <p className="mb-6 text-gray-200">
            Join thousands of buyers in Portugal
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/tools"
              className="bg-[#C9A227] px-6 py-3 rounded-lg font-medium hover:bg-yellow-600"
            >
              Start with Free Tools
            </Link>

            <Link
              href="/properties"
              className="border border-white px-6 py-3 rounded-lg hover:bg-white/10"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}