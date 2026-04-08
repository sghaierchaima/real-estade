// app/dashboard/users/page.tsx
import { Eye, Search, SlidersHorizontal } from "lucide-react";

const stats = [
  { label: "Total Users", value: "2,547", sub: "+127 this month" },
  { label: "Active Users", value: "1,823", sub: "71% active rate" },
  { label: "Insider Tier", value: "234", sub: "+18 this month" },
  { label: "Avg. Profile", value: "68%", sub: "+5% completion" },
];

const users = [
  {
    initials: "J",
    name: "John Smith",
    email: "john.smith@email.com",
    tier: "Explorer",
    profile: 75,
    activityMain: "8 properties",
    activitySub: "12 tools used",
    status: "Active",
  },
  {
    initials: "M",
    name: "Maria Garcia",
    email: "maria.g@email.com",
    tier: "Insider",
    profile: 95,
    activityMain: "15 properties",
    activitySub: "24 tools used",
    status: "Active",
  },
  {
    initials: "D",
    name: "David Chen",
    email: "david.chen@email.com",
    tier: "Free",
    profile: 35,
    activityMain: "3 properties",
    activitySub: "5 tools used",
    status: "Active",
  },
  {
    initials: "E",
    name: "Emma Williams",
    email: "emma.w@email.com",
    tier: "Explorer",
    profile: 65,
    activityMain: "12 properties",
    activitySub: "18 tools used",
    status: "Active",
  },
  {
    initials: "T",
    name: "Thomas Brown",
    email: "t.brown@email.com",
    tier: "Free",
    profile: 20,
    activityMain: "1 properties",
    activitySub: "2 tools used",
    status: "New",
  },
];

function tierBadge(tier: string) {
  if (tier === "Insider") return "bg-[#D4AF37] text-white";
  if (tier === "Explorer") return "bg-[#E8F0FF] text-[#2563EB]";
  return "bg-[#F3F4F6] text-[#475467]";
}

function statusBadge(status: string) {
  if (status === "Active") return "bg-[#DCFCE7] text-[#16A34A]";
  if (status === "New") return "bg-[#DBEAFE] text-[#2563EB]";
  return "bg-[#F3F4F6] text-[#475467]";
}

export default function UsersPage() {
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
                placeholder="Search users by name or email..."
                className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-white pl-14 pr-4 text-[17px] text-[#0F2340] outline-none placeholder:text-[#98A2B3]"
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
                <th className="px-7 py-5">Tier</th>
                <th className="px-7 py-5">Profile</th>
                <th className="px-7 py-5">Activity</th>
                <th className="px-7 py-5">Status</th>
                <th className="px-7 py-5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.email} className="border-t border-[#EAECF0]">
                  <td className="px-7 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#475467_0%,#D4AF37_100%)] text-[18px] font-semibold text-white">
                        {user.initials}
                      </div>
                      <div>
                        <p className="text-[18px] font-semibold text-[#0F2340]">
                          {user.name}
                        </p>
                        <p className="text-[15px] text-[#667085]">{user.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-7 py-5">
                    <span
                      className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${tierBadge(
                        user.tier
                      )}`}
                    >
                      {user.tier}
                    </span>
                  </td>

                  <td className="px-7 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-[112px] overflow-hidden rounded-full bg-[#E5E7EB]">
                        <div
                          className="h-full rounded-full bg-[#2E7D32]"
                          style={{ width: `${user.profile}%` }}
                        />
                      </div>
                      <span className="text-[16px] font-medium text-[#475467]">
                        {user.profile}%
                      </span>
                    </div>
                  </td>

                  <td className="px-7 py-5">
                    <p className="text-[18px] font-semibold text-[#0F2340]">
                      {user.activityMain}
                    </p>
                    <p className="text-[15px] text-[#667085]">{user.activitySub}</p>
                  </td>

                  <td className="px-7 py-5">
                    <span
                      className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${statusBadge(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="px-7 py-5 text-right">
                    <button className="inline-flex items-center gap-2 text-[18px] font-medium text-[#0F2340]">
                      <Eye className="h-5 w-5" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}