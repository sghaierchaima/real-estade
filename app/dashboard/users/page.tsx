"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, Search, SlidersHorizontal, Trash2 } from "lucide-react";
import { getCurrentUserProfile, UserProfile } from "@/app/lib/auth";
import { supabase } from "@/app/lib/supabase";

type ProfileRow = {
  id: string;
  full_name: string | null;
  email: string | null;
  role: "buyer" | "professional" | "admin";
  created_at?: string | null;
};

function roleBadge(role: string) {
  if (role === "admin") return "bg-[#1B365D] text-white";
  if (role === "professional") return "bg-[#E8F0FF] text-[#2563EB]";
  return "bg-[#F3F4F6] text-[#475467]";
}

function statusBadge(status: string) {
  if (status === "Active") return "bg-[#DCFCE7] text-[#16A34A]";
  if (status === "New") return "bg-[#DBEAFE] text-[#2563EB]";
  return "bg-[#F3F4F6] text-[#475467]";
}

function getInitials(name: string | null, email: string | null) {
  if (name && name.trim().length > 0) {
    const parts = name.trim().split(" ").filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.trim().charAt(0).toUpperCase();
  }
  if (email && email.trim().length > 0) {
    return email.trim().charAt(0).toUpperCase();
  }
  return "U";
}

function getStatus(createdAt?: string | null) {
  if (!createdAt) return "Active";

  const created = new Date(createdAt).getTime();
  const now = Date.now();
  const diffDays = (now - created) / (1000 * 60 * 60 * 24);

  if (diffDays <= 7) return "New";
  return "Active";
}

function getProfileCompletion(role: string) {
  if (role === "admin") return 100;
  if (role === "professional") return 85;
  return 65;
}

export default function UsersPage() {
  const router = useRouter();

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [search, setSearch] = useState("");

  const loadPage = async () => {
    setLoading(true);

    const profile = await getCurrentUserProfile();

    if (!profile) {
      router.replace("/login");
      return;
    }

    if (profile.role !== "admin") {
      router.replace("/acces-denied");
      return;
    }

    setCurrentUser(profile);

    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, email, role, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("LOAD USERS ERROR:", error);
      setProfiles([]);
    } else {
      console.log("profiles loaded:", data);
      setProfiles((data ?? []) as ProfileRow[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadPage();
  }, []);

  const handleDeleteProfile = async (userId: string) => {
    if (!currentUser) return;
    if (userId === currentUser.id) {
      alert("You cannot delete your own admin profile.");
      return;
    }

    const confirmed = window.confirm("Are you sure you want to delete this profile?");
    if (!confirmed) return;

    const { error } = await supabase.from("profiles").delete().eq("id", userId);

    if (error) {
      alert(error.message);
      return;
    }

    setProfiles((prev) => prev.filter((user) => user.id !== userId));
  };

  const filteredUsers = useMemo(() => {
    const q = search.toLowerCase().trim();

    return profiles.filter((user) => {
      if (!q) return true;

      return (
        user.full_name?.toLowerCase().includes(q) ||
        user.email?.toLowerCase().includes(q) ||
        user.role?.toLowerCase().includes(q)
      );
    });
  }, [profiles, search]);

  const stats = useMemo(() => {
    const totalUsers = profiles.length;
    const activeUsers = profiles.filter(
      (user) => getStatus(user.created_at) === "Active"
    ).length;
    const professionalUsers = profiles.filter(
      (user) => user.role === "professional"
    ).length;

    const averageProfile =
      profiles.length > 0
        ? Math.round(
            profiles.reduce(
              (acc, user) => acc + getProfileCompletion(user.role),
              0
            ) / profiles.length
          )
        : 0;

    return [
      {
        label: "Total Users",
        value: totalUsers.toLocaleString(),
        sub: `${profiles.filter((u) => getStatus(u.created_at) === "New").length} new recently`,
      },
      {
        label: "Active Users",
        value: activeUsers.toLocaleString(),
        sub:
          totalUsers > 0
            ? `${Math.round((activeUsers / totalUsers) * 100)}% active rate`
            : "0% active rate",
      },
      {
        label: "Professionals",
        value: professionalUsers.toLocaleString(),
        sub: "Registered professionals",
      },
      {
        label: "Avg. Profile",
        value: `${averageProfile}%`,
        sub: "Estimated completion",
      },
    ];
  }, [profiles]);

  if (loading) {
    return <div className="p-6 text-[#475467]">Loading users...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[52px] font-semibold leading-[1] tracking-[-0.02em] text-[#0F2340]">
          User Management
        </h1>
        <p className="mt-3 text-[18px] text-[#667085]">
          Manage and monitor your user base
        </p>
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
            <p className="mt-10 text-[15px] text-[#667085]">{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[28px] border border-[#E4E7EC] bg-white shadow-[0_4px_20px_rgba(15,35,64,0.04)]">
        <div className="border-b border-[#E4E7EC] p-7">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-[780px]">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
              <input
                type="text"
                placeholder="Search users by name, email or role..."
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
              <button className="inline-flex h-14 items-center rounded-2xl bg-[#1B365D] px-7 text-[18px] font-semibold text-white">
                Export Users
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#F9FAFB]">
              <tr className="text-left text-[14px] font-semibold uppercase tracking-[0.04em] text-[#475467]">
                <th className="px-7 py-5">User</th>
                <th className="px-7 py-5">Role</th>
                <th className="px-7 py-5">Profile</th>
                <th className="px-7 py-5">Activity</th>
                <th className="px-7 py-5">Status</th>
                <th className="px-7 py-5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-7 py-10 text-center text-[#667085]">
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const completion = getProfileCompletion(user.role);
                  const status = getStatus(user.created_at);

                  return (
                    <tr key={user.id} className="border-t border-[#EAECF0]">
                      <td className="px-7 py-5">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#475467_0%,#D4AF37_100%)] text-[18px] font-semibold text-white">
                            {getInitials(user.full_name, user.email)}
                          </div>
                          <div>
                            <p className="text-[18px] font-semibold text-[#0F2340]">
                              {user.full_name || "Unnamed user"}
                            </p>
                            <p className="text-[15px] text-[#667085]">
                              {user.email || "No email"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-7 py-5">
                        <span
                          className={`rounded-full px-4 py-1.5 text-[15px] font-semibold capitalize ${roleBadge(
                            user.role
                          )}`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td className="px-7 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-[112px] overflow-hidden rounded-full bg-[#E5E7EB]">
                            <div
                              className="h-full rounded-full bg-[#2E7D32]"
                              style={{ width: `${completion}%` }}
                            />
                          </div>
                          <span className="text-[16px] font-medium text-[#475467]">
                            {completion}%
                          </span>
                        </div>
                      </td>

                      <td className="px-7 py-5">
                        <p className="text-[18px] font-semibold text-[#0F2340] capitalize">
                          {user.role}
                        </p>
                        <p className="text-[15px] text-[#667085]">
                          Joined {user.created_at ? new Date(user.created_at).toLocaleDateString() : "-"}
                        </p>
                      </td>

                      <td className="px-7 py-5">
                        <span
                          className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${statusBadge(
                            status
                          )}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="px-7 py-5">
                        <div className="flex items-center justify-end gap-4">
                          <button className="inline-flex items-center gap-2 text-[18px] font-medium text-[#0F2340]">
                            <Eye className="h-5 w-5" />
                            View
                          </button>

                          <button
                            onClick={() => handleDeleteProfile(user.id)}
                            className="inline-flex items-center gap-2 text-[18px] font-medium text-[#D92D20]"
                          >
                            <Trash2 className="h-5 w-5" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}