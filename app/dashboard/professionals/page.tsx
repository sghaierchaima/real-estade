"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, Mail, Search, SlidersHorizontal, Star } from "lucide-react";
import { getCurrentUserProfile, UserProfile } from "@/app/lib/auth";
import { supabase } from "@/app/lib/supabase";

type ProfessionalProfileRow = {
  id: string;
  user_id: string;
  professional_type: string | null;
  company_name: string | null;
  bio: string | null;
  languages: string[] | null;
  rating: number | null;
  reviews_count: number | null;
  clients_count: number | null;
  verification_status: "pending" | "active" | "suspended" | null;
  is_featured: boolean | null;
  profile_completion: number | null;
  created_at: string | null;
  profiles: {
    id: string;
    full_name: string | null;
    email: string | null;
    avatar_url: string | null;
    role: "buyer" | "professional" | "admin";
  } | null;
};

function getInitials(name: string | null, email: string | null) {
  if (name && name.trim()) return name.trim().charAt(0).toUpperCase();
  if (email && email.trim()) return email.trim().charAt(0).toUpperCase();
  return "P";
}

function statusBadge(status: string) {
  if (status === "active") return "bg-[#DCFCE7] text-[#16A34A]";
  if (status === "pending") return "bg-[#FEF3C7] text-[#B54708]";
  if (status === "suspended") return "bg-[#FEE2E2] text-[#DC2626]";
  return "bg-[#F3F4F6] text-[#475467]";
}

export default function ProfessionalsPage() {
  const router = useRouter();

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [professionals, setProfessionals] = useState<ProfessionalProfileRow[]>([]);
  const [search, setSearch] = useState("");

  const loadPage = async () => {
    setLoading(true);

    const profile = await getCurrentUserProfile();

    if (!profile) {
      router.push("/login");
      return;
    }

    if (profile.role !== "admin") {
      router.push("/dashboard");
      return;
    }

    setCurrentUser(profile);

    const { data, error } = await supabase
      .from("professional_profiles")
      .select(`
        id,
        user_id,
        professional_type,
        company_name,
        bio,
        languages,
        rating,
        reviews_count,
        clients_count,
        verification_status,
        is_featured,
        profile_completion,
        created_at,
        profiles!inner (
          id,
          full_name,
          email,
          avatar_url,
          role
        )
      `)
      .eq("profiles.role", "professional")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("LOAD PROFESSIONALS ERROR:", error);
      setProfessionals([]);
    } else {
      setProfessionals((data ?? []) as unknown as ProfessionalProfileRow[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadPage();
  }, []);

  const filteredProfessionals = useMemo(() => {
    return professionals.filter((pro) => {
      const q = search.toLowerCase();

      const name = pro.profiles?.full_name?.toLowerCase() ?? "";
      const email = pro.profiles?.email?.toLowerCase() ?? "";
      const type = pro.professional_type?.toLowerCase() ?? "";
      const company = pro.company_name?.toLowerCase() ?? "";

      return (
        name.includes(q) ||
        email.includes(q) ||
        type.includes(q) ||
        company.includes(q)
      );
    });
  }, [professionals, search]);

  const stats = useMemo(() => {
    const totalProfessionals = professionals.length;

    const activeProfessionals = professionals.filter(
      (pro) => pro.verification_status === "active"
    ).length;

    const pendingReview = professionals.filter(
      (pro) => pro.verification_status === "pending"
    ).length;

    const avgRating =
      professionals.length > 0
        ? (
            professionals.reduce(
              (acc, pro) => acc + Number(pro.rating || 0),
              0
            ) / professionals.length
          ).toFixed(1)
        : "0.0";

    return [
      {
        label: "Total Professionals",
        value: totalProfessionals.toLocaleString(),
        sub: "+ dynamic data",
      },
      {
        label: "Active",
        value: activeProfessionals.toLocaleString(),
        sub:
          totalProfessionals > 0
            ? `${Math.round((activeProfessionals / totalProfessionals) * 100)}% active rate`
            : "0% active rate",
      },
      {
        label: "Pending Review",
        value: pendingReview.toLocaleString(),
        sub: "Awaiting approval",
      },
      {
        label: "Avg. Rating",
        value: avgRating,
        sub: "Based on reviews",
        star: true,
      },
    ];
  }, [professionals]);

  if (loading) {
    return <div className="p-6 text-[#475467]">Loading professionals...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-[52px] font-semibold leading-[1] tracking-[-0.02em] text-[#0F2340]">
            Professional Management
          </h1>
          <p className="mt-3 text-[18px] text-[#667085]">
            Manage and verify professionals in your network
          </p>
        </div>

        <button className="inline-flex h-14 items-center rounded-2xl bg-[#1B365D] px-7 text-[18px] font-semibold text-white">
          Add Professional
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-[28px] border border-[#E4E7EC] bg-white p-7 shadow-[0_4px_20px_rgba(15,35,64,0.04)]"
          >
            <p className="text-[16px] text-[#667085]">{item.label}</p>
            <p className="mt-10 text-[48px] font-semibold leading-none text-[#0F2340]">
              {item.value}
            </p>
            <div className="mt-10 flex items-center gap-2 text-[15px] text-[#667085]">
              {"star" in item && item.star ? (
                <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
              ) : null}
              <span>{item.sub}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[28px] border border-[#E4E7EC] bg-white shadow-[0_4px_20px_rgba(15,35,64,0.04)]">
        <div className="border-b border-[#E4E7EC] p-7">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-[820px]">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
              <input
                type="text"
                placeholder="Search professionals..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-white pl-14 pr-4 text-[17px] text-[#0F2340] outline-none placeholder:text-[#98A2B3] focus:border-[#1B365D] focus:ring-4 focus:ring-[#1B365D]/10"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="inline-flex h-14 items-center gap-3 rounded-2xl border border-[#D0D5DD] px-6 text-[18px] font-medium text-[#0F2340]">
                <SlidersHorizontal className="h-5 w-5" />
                Filters
              </button>
              <button className="inline-flex h-14 items-center rounded-2xl border border-[#D0D5DD] bg-white px-7 text-[18px] font-medium text-[#0F2340]">
                Export Data
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#F9FAFB]">
              <tr className="text-left text-[14px] font-semibold uppercase tracking-[0.04em] text-[#475467]">
                <th className="px-7 py-5">Professional</th>
                <th className="px-7 py-5">Type</th>
                <th className="px-7 py-5">Rating</th>
                <th className="px-7 py-5">Clients</th>
                <th className="px-7 py-5">Languages</th>
                <th className="px-7 py-5">Status</th>
                <th className="px-7 py-5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProfessionals.map((pro) => {
                const initials = getInitials(
                  pro.profiles?.full_name ?? null,
                  pro.profiles?.email ?? null
                );

                return (
                  <tr key={pro.id} className="border-t border-[#EAECF0]">
                    <td className="px-7 py-5">
                      <div className="flex items-center gap-4">
                        {pro.profiles?.avatar_url ? (
                          <img
                            src={pro.profiles.avatar_url}
                            alt={pro.profiles.full_name || "Professional"}
                            className="h-12 w-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#475467_0%,#D4AF37_100%)] text-[18px] font-semibold text-white">
                            {initials}
                          </div>
                        )}

                        <div>
                          <p className="text-[18px] font-semibold text-[#0F2340]">
                            {pro.profiles?.full_name || "Unnamed professional"}
                          </p>
                          <p className="text-[15px] text-[#667085]">
                            {pro.profiles?.email || "No email"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-7 py-5 text-[18px] text-[#0F2340]">
                      {pro.professional_type || "Not specified"}
                    </td>

                    <td className="px-7 py-5">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                        <span className="text-[18px] font-semibold text-[#0F2340]">
                          {Number(pro.rating || 0).toFixed(1)}
                        </span>
                        <span className="text-[15px] text-[#667085]">
                          ({pro.reviews_count || 0})
                        </span>
                      </div>
                    </td>

                    <td className="px-7 py-5 text-[18px] text-[#0F2340]">
                      {pro.clients_count || 0} clients
                    </td>

                    <td className="px-7 py-5 text-[18px] text-[#475467]">
                      {pro.languages?.length ? pro.languages.join(", ") : "-"}
                    </td>

                    <td className="px-7 py-5">
                      <span
                        className={`rounded-full px-4 py-1.5 text-[15px] font-semibold capitalize ${statusBadge(
                          pro.verification_status || "pending"
                        )}`}
                      >
                        {pro.verification_status || "pending"}
                      </span>
                    </td>

                    <td className="px-7 py-5">
                      <div className="flex items-center justify-end gap-5 text-[#0F2340]">
                        <button className="inline-flex items-center gap-2 text-[18px] font-medium">
                          <Eye className="h-5 w-5" />
                          View
                        </button>
                        <button>
                          <Mail className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}