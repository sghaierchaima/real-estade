import { ArrowUpRight, Eye, Mail, MoreHorizontal, Phone } from "lucide-react";

const leads = [
  {
    name: "Michael Johnson",
    email: "michael.j@email.com",
    initials: "M",
    source: "Mortgage Calculator",
    time: "5 min ago",
    budget: "€500K - €750K",
    quality: "Hot",
    status: "New",
  },
  {
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    initials: "L",
    source: "Property Viewing",
    time: "23 min ago",
    budget: "€300K - €500K",
    quality: "Warm",
    status: "Contacted",
  },
  {
    name: "Robert Taylor",
    email: "robert.t@email.com",
    initials: "R",
    source: "Newsletter",
    time: "1 hour ago",
    budget: "€750K+",
    quality: "Cold",
    status: "New",
  },
  {
    name: "Sophie Martin",
    email: "sophie.m@email.com",
    initials: "S",
    source: "Professional Match",
    time: "2 hours ago",
    budget: "€500K+",
    quality: "Hot",
    status: "Matched",
  },
];

function badgeClasses(value: string) {
  if (value === "Hot") return "bg-red-50 text-red-500";
  if (value === "Warm") return "bg-orange-50 text-orange-500";
  if (value === "Cold") return "bg-blue-50 text-blue-500";
  if (value === "Contacted") return "bg-purple-50 text-purple-600";
  if (value === "Matched") return "bg-green-50 text-green-600";
  return "bg-blue-50 text-blue-600";
}

export default function LatestLeads() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-[#E9EDF3] bg-white shadow-[0_8px_24px_rgba(15,35,64,0.05)]">
      <div className="flex items-center justify-between border-b border-[#EEF2F6] px-7 py-6">
        <div>
          <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0F2340]">
            Latest Leads
          </h3>
          <p className="mt-1 text-[15px] text-gray-500">
            Most recent incoming leads
          </p>
        </div>

        <button className="inline-flex items-center gap-2 rounded-2xl border border-[#E5EAF1] bg-white px-4 py-2.5 text-[15px] font-medium text-[#1B365D] transition hover:bg-[#F8FAFC]">
          View All
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-[#EEF2F6] text-left text-[13px] uppercase tracking-[0.08em] text-gray-500">
              <th className="px-7 py-5 font-semibold">Lead</th>
              <th className="px-7 py-5 font-semibold">Source</th>
              <th className="px-7 py-5 font-semibold">Budget</th>
              <th className="px-7 py-5 font-semibold">Quality</th>
              <th className="px-7 py-5 font-semibold">Status</th>
              <th className="px-7 py-5 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead.email}
                className="border-b border-[#F4F6F8] last:border-b-0"
              >
                <td className="px-7 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(to_bottom_right,#1B365D,#C9A227)] text-[16px] font-semibold text-white shadow-sm">
                      {lead.initials}
                    </div>
                    <div>
                      <p className="text-[17px] font-semibold text-[#0F2340]">
                        {lead.name}
                      </p>
                      <p className="text-[14px] text-gray-500">{lead.email}</p>
                    </div>
                  </div>
                </td>

                <td className="px-7 py-5">
                  <p className="text-[16px] font-medium text-[#0F2340]">
                    {lead.source}
                  </p>
                  <p className="text-[14px] text-gray-500">{lead.time}</p>
                </td>

                <td className="px-7 py-5 text-[16px] font-medium text-[#0F2340]">
                  {lead.budget}
                </td>

                <td className="px-7 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-[13px] font-semibold ${badgeClasses(
                      lead.quality
                    )}`}
                  >
                    {lead.quality}
                  </span>
                </td>

                <td className="px-7 py-5">
                  <span
                    className={`rounded-full px-3 py-1 text-[13px] font-semibold ${badgeClasses(
                      lead.status
                    )}`}
                  >
                    {lead.status}
                  </span>
                </td>

                <td className="px-7 py-5">
                  <div className="flex items-center justify-end gap-4 text-[#1B365D]">
                    <button className="transition hover:opacity-70">
                      <Eye className="h-5 w-5" />
                    </button>
                    <button className="transition hover:opacity-70">
                      <Mail className="h-5 w-5" />
                    </button>
                    <button className="transition hover:opacity-70">
                      <Phone className="h-5 w-5" />
                    </button>
                    <button className="transition hover:opacity-70">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}