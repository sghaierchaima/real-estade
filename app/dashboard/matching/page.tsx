// app/dashboard/matching/page.tsx
import { Clock3, GitBranch, Target, Zap } from "lucide-react";

const stats = [
  {
    icon: <GitBranch className="h-6 w-6 text-[#9333EA]" />,
    bg: "bg-[#F3E8FF]",
    value: "89",
    label: "Total Matches",
    sub: "+12 this week",
  },
  {
    icon: <Clock3 className="h-6 w-6 text-[#F97316]" />,
    bg: "bg-[#FFF7ED]",
    value: "47",
    label: "Pending Matches",
    sub: "Ready to match",
  },
  {
    icon: <Target className="h-6 w-6 text-[#16A34A]" />,
    bg: "bg-[#DCFCE7]",
    value: "87%",
    label: "Success Rate",
    sub: "+5% this month",
  },
  {
    icon: <Zap className="h-6 w-6 text-[#2563EB]" />,
    bg: "bg-[#DBEAFE]",
    value: "2.3 days",
    label: "Avg Match Time",
    sub: "-0.5 days",
  },
];

const recentMatches = [
  {
    initials: "M",
    buyer: "Michael Johnson",
    time: "2 hours ago",
    pro: "Sofia Martinez",
    role: "Mortgage Broker",
    score: 95,
    status: "Active",
  },
  {
    initials: "L",
    buyer: "Lisa Anderson",
    time: "5 hours ago",
    pro: "David Chen",
    role: "Real Estate Lawyer",
    score: 92,
    status: "Contacted",
  },
  {
    initials: "R",
    buyer: "Robert Taylor",
    time: "1 day ago",
    pro: "Emma Williams",
    role: "Property Agent",
    score: 88,
    status: "Pending",
  },
  {
    initials: "S",
    buyer: "Sophie Martin",
    time: "1 day ago",
    pro: "João Silva",
    role: "Tax Advisor",
    score: 91,
    status: "Active",
  },
  {
    initials: "J",
    buyer: "James Wilson",
    time: "2 days ago",
    pro: "Anna Schmidt",
    role: "Mortgage Broker",
    score: 85,
    status: "Contacted",
  },
];

const pendingMatches = [
  {
    name: "Thomas Anderson",
    budget: "€500K - €750K",
    location: "Lisbon",
    needs: "Mortgage Broker, Property Agent",
    score: 87,
  },
  {
    name: "Maria Santos",
    budget: "€300K - €500K",
    location: "Porto",
    needs: "Tax Advisor, Lawyer",
    score: 82,
  },
  {
    name: "Pierre Dubois",
    budget: "€750K+",
    location: "Algarve",
    needs: "Property Agent",
    score: 90,
  },
];

function statusBadge(status: string) {
  if (status === "Active") return "bg-[#DCFCE7] text-[#16A34A]";
  if (status === "Contacted") return "bg-[#DBEAFE] text-[#2563EB]";
  if (status === "Pending") return "bg-[#FEF3C7] text-[#EA580C]";
  return "bg-[#F3F4F6] text-[#475467]";
}

export default function MatchingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[52px] font-semibold leading-[1] tracking-[-0.02em] text-[#0F2340]">
          Matching System
        </h1>
        <p className="mt-3 text-[18px] text-[#667085]">
          AI-powered buyer and professional matching
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-[28px] border border-[#E4E7EC] bg-white p-7 shadow-[0_4px_20px_rgba(15,35,64,0.04)]"
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg}`}>
              {item.icon}
            </div>
            <p className="mt-12 text-[48px] font-semibold leading-none text-[#0F2340]">
              {item.value}
            </p>
            <p className="mt-3 text-[18px] text-[#344054]">{item.label}</p>
            <p className="mt-3 text-[15px] text-[#667085]">{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-[28px] border border-[#E4E7EC] bg-white shadow-[0_4px_20px_rgba(15,35,64,0.04)]">
          <div className="flex items-center justify-between border-b border-[#E4E7EC] p-7">
            <div>
              <h2 className="text-[22px] font-semibold text-[#0F2340]">
                Recent Matches
              </h2>
              <p className="mt-1 text-[16px] text-[#667085]">
                Latest buyer-professional matches
              </p>
            </div>

            <button className="rounded-2xl border border-[#D0D5DD] px-6 py-3 text-[18px] font-medium text-[#0F2340]">
              View All
            </button>
          </div>

          <div>
            {recentMatches.map((item) => (
              <div key={item.buyer} className="border-b border-[#EAECF0] p-7 last:border-b-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#475467_0%,#D4AF37_100%)] text-[18px] font-semibold text-white">
                      {item.initials}
                    </div>

                    <div>
                      <p className="text-[18px] font-semibold text-[#0F2340]">{item.buyer}</p>
                      <p className="text-[15px] text-[#667085]">{item.time}</p>

                      <p className="mt-4 text-[18px] text-[#344054]">
                        {item.pro} • {item.role}
                      </p>
                    </div>
                  </div>

                  <span className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${statusBadge(item.status)}`}>
                    {item.status}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <div className="flex-1">
                    <p className="mb-2 text-[16px] text-[#344054]">Match Score</p>
                    <div className="h-3 overflow-hidden rounded-full bg-[#E5E7EB]">
                      <div
                        className="h-full rounded-full bg-[linear-gradient(90deg,#1B365D_0%,#D4AF37_100%)]"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>

                  <span className="min-w-[48px] text-[18px] font-semibold text-[#0F2340]">
                    {item.score}%
                  </span>

                  <button className="text-[18px] font-medium text-[#0F2340]">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-[#E4E7EC] bg-white p-7 shadow-[0_4px_20px_rgba(15,35,64,0.04)]">
            <h2 className="text-[22px] font-semibold text-[#0F2340]">Match Quality</h2>

            <div className="mx-auto mt-8 h-44 w-44 rounded-full border-[18px] border-[#2E7D32] border-r-[#D4AF37] border-b-[#D4AF37] border-l-[#1976D2]" />

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between text-[16px]">
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-[#2E7D32]" />
                  <span className="text-[#344054]">Excellent</span>
                </div>
                <span className="font-semibold text-[#0F2340]">45 matches</span>
              </div>

              <div className="flex items-center justify-between text-[16px]">
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-[#D4AF37]" />
                  <span className="text-[#344054]">Good</span>
                </div>
                <span className="font-semibold text-[#0F2340]">32 matches</span>
              </div>

              <div className="flex items-center justify-between text-[16px]">
                <div className="flex items-center gap-3">
                  <span className="h-4 w-4 rounded-full bg-[#1976D2]" />
                  <span className="text-[#344054]">Fair</span>
                </div>
                <span className="font-semibold text-[#0F2340]">12 matches</span>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-[#E4E7EC] bg-white p-7 shadow-[0_4px_20px_rgba(15,35,64,0.04)]">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-[22px] font-semibold text-[#0F2340]">
                Pending Matches
              </h2>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FEE2E2] text-[14px] font-semibold text-[#EF4444]">
                3
              </span>
            </div>

            <div className="space-y-5">
              {pendingMatches.map((item) => (
                <div key={item.name} className="rounded-[24px] bg-[#F8FAFC] p-5">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-[18px] font-semibold text-[#0F2340]">
                      {item.name}
                    </h3>
                    <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-[14px] font-semibold text-[#2563EB]">
                      Score: {item.score}
                    </span>
                  </div>

                  <div className="space-y-2 text-[16px] text-[#475467]">
                    <p>Budget: {item.budget}</p>
                    <p>Location: {item.location}</p>
                    <p>Needs: {item.needs}</p>
                  </div>

                  <button className="mt-5 flex h-12 w-full items-center justify-center rounded-2xl bg-[#1B365D] text-[18px] font-semibold text-white">
                    Create Match
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}