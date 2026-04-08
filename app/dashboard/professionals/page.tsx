// app/dashboard/professionals/page.tsx
import { Eye, Mail, Search, SlidersHorizontal, Star } from "lucide-react";

const stats = [
  { label: "Total Professionals", value: "187", sub: "+12 this month" },
  { label: "Active", value: "164", sub: "88% active rate" },
  { label: "Pending Review", value: "15", sub: "Awaiting approval" },
  { label: "Avg. Rating", value: "4.8", sub: "Excellent", star: true },
];

const professionals = [
  {
    initials: "S",
    name: "Sofia Martinez",
    email: "sofia.m@broker.com",
    type: "Mortgage Broker",
    rating: "4.9",
    reviews: "127",
    clients: "45 clients",
    languages: "EN, PT, ES",
    status: "Active",
  },
  {
    initials: "D",
    name: "David Chen",
    email: "david.c@law.com",
    type: "Real Estate Lawyer",
    rating: "5.0",
    reviews: "89",
    clients: "32 clients",
    languages: "EN, PT, CN",
    status: "Active",
  },
];

export default function ProfessionalsPage() {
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
              {item.star && <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />}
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
                className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-white pl-14 pr-4 text-[17px] text-[#0F2340] outline-none placeholder:text-[#98A2B3]"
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
              {professionals.map((pro) => (
                <tr key={pro.email} className="border-t border-[#EAECF0]">
                  <td className="px-7 py-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(135deg,#475467_0%,#D4AF37_100%)] text-[18px] font-semibold text-white">
                        {pro.initials}
                      </div>
                      <div>
                        <p className="text-[18px] font-semibold text-[#0F2340]">
                          {pro.name}
                        </p>
                        <p className="text-[15px] text-[#667085]">{pro.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-7 py-5 text-[18px] text-[#0F2340]">{pro.type}</td>

                  <td className="px-7 py-5">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                      <span className="text-[18px] font-semibold text-[#0F2340]">
                        {pro.rating}
                      </span>
                      <span className="text-[15px] text-[#667085]">
                        ({pro.reviews})
                      </span>
                    </div>
                  </td>

                  <td className="px-7 py-5 text-[18px] text-[#0F2340]">{pro.clients}</td>
                  <td className="px-7 py-5 text-[18px] text-[#475467]">{pro.languages}</td>

                  <td className="px-7 py-5">
                    <span className="rounded-full bg-[#DCFCE7] px-4 py-1.5 text-[15px] font-semibold text-[#16A34A]">
                      {pro.status}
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
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}