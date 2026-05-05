"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Story = {
  id: string;
  title: string;
  excerpt: string | null;
  author: string | null;
  location: string | null;
  created_at: string | null;
  status: string | null;
};

export default function AdminStories() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStories();
  }, []);

  async function fetchStories() {
    setLoading(true);

    const { data, error } = await supabase
      .from("learn_articles")
      .select("id,title,excerpt,author,location,created_at,status")
      .eq("status", "pending")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("FETCH STORIES ERROR:", error.message);
      setStories([]);
    } else {
      setStories((data || []) as Story[]);
    }

    setLoading(false);
  }

  async function approve(id: string) {
    const { error } = await supabase
      .from("learn_articles")
      .update({ status: "approved", is_verified: true })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchStories();
  }

  async function reject(id: string) {
    const { error } = await supabase
      .from("learn_articles")
      .update({ status: "rejected", is_verified: false })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchStories();
  }

  return (
    <div className="p-10">
      <h1 className="mb-2 text-2xl font-bold text-[#0F2340]">
        Pending Success Stories
      </h1>

      <p className="mb-8 text-gray-500">
        Review user-submitted stories before publishing them on the Learn page.
      </p>

      {loading ? (
        <div className="rounded-xl border bg-white p-8 text-gray-500">
          Loading stories...
        </div>
      ) : stories.length === 0 ? (
        <div className="rounded-xl border bg-white p-8 text-gray-500">
          No pending stories.
        </div>
      ) : (
        <div className="space-y-4">
          {stories.map((story) => (
            <div
              key={story.id}
              className="rounded-xl border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-[#0F2340]">
                    {story.title}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {story.author || "Anonymous"} •{" "}
                    {story.location || "Portugal"}
                  </p>
                </div>

                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                  Pending
                </span>
              </div>

              <p className="mb-5 leading-7 text-gray-600">
                {story.excerpt || "No excerpt provided."}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => approve(story.id)}
                  className="rounded-lg bg-[#1B365D] px-4 py-2 font-semibold text-white hover:bg-[#10284d]"
                >
                  Approve
                </button>

                <button
                  onClick={() => reject(story.id)}
                  className="rounded-lg border border-red-200 px-4 py-2 font-semibold text-red-600 hover:bg-red-50"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}