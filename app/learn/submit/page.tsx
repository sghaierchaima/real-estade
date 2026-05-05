"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { CheckCircle2, MapPin, PenLine, Send, Sparkles, User } from "lucide-react";

export default function SubmitStory() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.target);

    const { data: user } = await supabase.auth.getUser();

    const payload = {
      title: form.get("title"),
      excerpt: form.get("excerpt"),
      content: form.get("content"),
      category: "User Story",
      author: form.get("author"),
      location: form.get("location"),
      article_type: "success_story",
      status: "pending",
      user_id: user.user?.id,
    };

    const { error } = await supabase.from("learn_articles").insert([payload]);

    setLoading(false);

    if (!error) {
      setSuccess(true);
    } else {
      alert("Error submitting story");
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F8F9FA] px-6 py-16 text-[#0F2340]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-120px] top-[-120px] h-[320px] w-[320px] rounded-full bg-[#1B365D]/10 blur-3xl" />
        <div className="absolute bottom-[-120px] right-[-100px] h-[320px] w-[320px] rounded-full bg-[#C9A227]/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(27,54,93,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left content */}
        <section className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/30 bg-white px-4 py-2 text-sm font-semibold text-[#1B365D] shadow-sm">
            <Sparkles className="h-4 w-4 text-[#C9A227]" />
            Share Your Buying Journey
          </div>

          <div>
            <h1 className="text-4xl font-bold tracking-[-0.04em] text-[#0F2340] md:text-6xl">
              Share your success story
            </h1>

            <p className="mt-5 max-w-xl text-[17px] leading-8 text-[#667085]">
              Tell us about your real estate experience in Portugal. Your story
              will be reviewed before being published on the Learn page.
            </p>
          </div>

          <div className="rounded-[28px] border border-[#E4E7EC] bg-white p-6 shadow-[0_20px_60px_rgba(15,35,64,0.08)]">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1B365D] text-white">
                <PenLine className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#0F2340]">
                  What happens next?
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#667085]">
                  After submission, your story will be sent to the admin for
                  approval. Once accepted, it can appear as a verified success
                  story.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Form card */}
        <section className="rounded-[34px] border border-[#E4E7EC] bg-white p-6 shadow-[0_24px_70px_rgba(15,35,64,0.12)] md:p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#0F2340]">
              Story details
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#667085]">
              Fill in the form below to submit your story.
            </p>
          </div>

          {success && (
            <div className="mb-6 flex items-start gap-3 rounded-[20px] border border-green-200 bg-green-50 p-4 text-green-700">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">Submitted successfully!</p>
                <p className="mt-1 text-sm">
                  Your story is waiting for admin approval.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#0F2340]">
                Story title
              </label>
              <input
                name="title"
                placeholder="Example: How I found my dream apartment in Lisbon"
                className="h-14 w-full rounded-[18px] border border-[#D0D5DD] bg-[#F9FAFB] px-5 text-sm text-[#0F2340] outline-none transition focus:border-[#1B365D] focus:bg-white focus:ring-4 focus:ring-[#1B365D]/10"
                required
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0F2340]">
                  Your name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
                  <input
                    name="author"
                    placeholder="Your name"
                    className="h-14 w-full rounded-[18px] border border-[#D0D5DD] bg-[#F9FAFB] pl-11 pr-5 text-sm text-[#0F2340] outline-none transition focus:border-[#1B365D] focus:bg-white focus:ring-4 focus:ring-[#1B365D]/10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#0F2340]">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
                  <input
                    name="location"
                    placeholder="Lisbon, Portugal"
                    className="h-14 w-full rounded-[18px] border border-[#D0D5DD] bg-[#F9FAFB] pl-11 pr-5 text-sm text-[#0F2340] outline-none transition focus:border-[#1B365D] focus:bg-white focus:ring-4 focus:ring-[#1B365D]/10"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#0F2340]">
                Short summary
              </label>
              <textarea
                name="excerpt"
                placeholder="Write a short summary of your story..."
                className="min-h-[110px] w-full resize-none rounded-[18px] border border-[#D0D5DD] bg-[#F9FAFB] px-5 py-4 text-sm leading-6 text-[#0F2340] outline-none transition focus:border-[#1B365D] focus:bg-white focus:ring-4 focus:ring-[#1B365D]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#0F2340]">
                Full story
              </label>
              <textarea
                name="content"
                placeholder="Tell us the full story..."
                className="min-h-[180px] w-full resize-none rounded-[18px] border border-[#D0D5DD] bg-[#F9FAFB] px-5 py-4 text-sm leading-6 text-[#0F2340] outline-none transition focus:border-[#1B365D] focus:bg-white focus:ring-4 focus:ring-[#1B365D]/10"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-[58px] w-full items-center justify-center gap-2 rounded-[18px] bg-[#1B365D] px-7 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(27,54,93,0.22)] transition hover:bg-[#0F2340] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {loading ? "Submitting..." : "Submit Story"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}