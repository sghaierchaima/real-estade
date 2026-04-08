// app/dashboard/leads/page.tsx
import {
  ArrowRight,
  Mail,
  Phone,
  Search,
  SlidersHorizontal,
  UserPlus,
} from "lucide-react";

const stats = [
  { label: "Total Leads", value: "847", sub: "+52 this week" },
  { label: "Hot Leads", value: "142", sub: "17% conversion" },
  { label: "Matched", value: "89", sub: "+12 this week" },
  { label: "Conversion Rate", value: "23%", sub: "+3% vs last month" },
];

const leads = [
  {
    initials: "M",
    name: "Michael Johnson",
    email: "michael.j@email.com",
    source: "Mortgage Calculator",
    date: "2024-02-18",
    interest: "Property Purchase",
    location: "Lisbon",
    budget: "€500K - €750K",
    quality: "Hot",
    status: "New",
  },
  {
    initials: "L",
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    source: "Property Viewing",
    date: "2024-02-17",
    interest: "Investment",
    location: "Porto",
    budget: "€300K - €500K",
    quality: "Warm",
    status: "Contacted",
  },
  {
    initials: "R",
    name: "Robert Taylor",
    email: "robert.t@email.com",
    source: "Newsletter Signup",
    date: "2024-02-16",
    interest: "Research Phase",
    location: "Algarve",
    budget: "€750K+",
    quality: "Cold",
    status: "New",
  },
  {
    initials: "S",
    name: "Sophie Martin",
    email: "sophie.m@email.com",
    source: "Professional Match",
    date: "2024-02-15",
    interest: "Golden Visa",
    location: "Cascais",
    budget: "€500K+",
    quality: "Hot",
    status: "Matched",
  },
  {
    initials: "J",
    name: "James Wilson",
    email: "james.w@email.com",
    source: "Content Download",
    date: "2024-02-14",
    interest: "Retirement Home",
    location: "Alentejo",
    budget: "€400K - €600K",
    quality: "Warm",
    status: "Contacted",
  },
];

function badge(type: string) {
  if (type === "Hot") return "bg-[#FEE2E2] text-[#EF4444]";
  if (type === "Warm") return "bg-[#FEF3C7] text-[#EA580C]";
  if (type === "Cold") return "bg-[#DBEAFE] text-[#2563EB]";
  if (type === "Matched") return "bg-[#DCFCE7] text-[#16A34A]";
  if (type === "Contacted") return "bg-[#F3E8FF] text-[#9333EA]";
  if (type === "New") return "bg-[#DBEAFE] text-[#2563EB]";
  return "bg-[#F3F4F6] text-[#475467]";
}

export default function LeadsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-[52px] font-semibold leading-[1] tracking-[-0.02em] text-[#0F2340]">
            Lead Management
          </h1>
          <p className="mt-3 text-[18px] text-[#667085]">
            Track and manage incoming leads
          </p>
        </div>

        <button className="inline-flex h-14 items-center gap-3 rounded-2xl bg-[#1B365D] px-7 text-[18px] font-semibold text-white">
          <UserPlus className="h-5 w-5" />
          Add Lead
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
            <p className="mt-10 text-[15px] text-[#2E7D32]">{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[28px] border border-[#E4E7EC] bg-white shadow-[0_4px_20px_rgba(15,35,64,0.04)]">
        <div className="border-b border-[#E4E7EC] p-7">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="relative w-full xl:max-w-[770px]">
              <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#98A2B3]" />
              <input
                type="text"
                placeholder="Search leads by name or email..."
                className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-white pl-14 pr-4 text-[17px] text-[#0F2340] outline-none placeholder:text-[#98A2B3]"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="inline-flex h-14 items-center gap-3 rounded-2xl border border-[#D0D5DD] px-6 text-[18px] font-medium text-[#0F2340]">
                <SlidersHorizontal className="h-5 w-5" />
                Filters
              </button>
              <button className="inline-flex h-14 items-center rounded-2xl border border-[#D0D5DD] bg-white px-7 text-[18px] font-medium text-[#0F2340]">
                Export Leads
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-[#F9FAFB]">
              <tr className="text-left text-[14px] font-semibold uppercase tracking-[0.04em] text-[#475467]">
                <th className="px-7 py-5">Lead</th>
                <th className="px-7 py-5">Source</th>
                <th className="px-7 py-5">Interest</th>
                <th className="px-7 py-5">Budget</th>
                <th className="px-7 py-5">Quality</th>
                <th className="px-7 py-5">Status</th>
                <th className="px-7 py-5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr key={lead.email} className="border-t border-[#EAECF0]">
                  <td className="px-7 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#475467_0%,#D4AF37_100%)] text-[18px] font-semibold text-white">
                        {lead.initials}
                      </div>
                      <div>
                        <p className="text-[18px] font-semibold text-[#0F2340]">
                          {lead.name}
                        </p>
                        <p className="text-[15px] text-[#667085]">{lead.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-7 py-5">
                    <p className="text-[18px] text-[#0F2340]">{lead.source}</p>
                    <p className="text-[15px] text-[#667085]">{lead.date}</p>
                  </td>

                  <td className="px-7 py-5">
                    <p className="text-[18px] text-[#0F2340]">{lead.interest}</p>
                    <p className="text-[15px] text-[#667085]">{lead.location}</p>
                  </td>

                  <td className="px-7 py-5 text-[18px] text-[#0F2340]">{lead.budget}</td>

                  <td className="px-7 py-5">
                    <span className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${badge(lead.quality)}`}>
                      {lead.quality}
                    </span>
                  </td>

                  <td className="px-7 py-5">
                    <span className={`rounded-full px-4 py-1.5 text-[15px] font-semibold ${badge(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>

                  <td className="px-7 py-5">
                    <div className="flex items-center justify-end gap-5 text-[#0F2340]">
                      <button><Mail className="h-5 w-5" /></button>
                      <button><Phone className="h-5 w-5" /></button>
                      <button><ArrowRight className="h-5 w-5" /></button>
                    </div>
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