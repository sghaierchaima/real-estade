import { ArrowUpRight, AlertCircle } from "lucide-react";

const alerts = [
  {
    title: "15 Pending Verifications",
    text: "New professionals awaiting approval",
    cta: "Review Now",
    tone: "red",
  },
  {
    title: "Hot Leads Unassigned",
    text: "142 qualified leads need matching",
    cta: "View Leads",
    tone: "red",
  },
  {
    title: "Content Review Needed",
    text: "8 articles pending approval",
    cta: "Review Content",
    tone: "orange",
  },
];

export default function NeedsAttention() {
  return (
    <div className="rounded-[28px] border border-[#E9EDF3] bg-white p-6 shadow-[0_8px_24px_rgba(15,35,64,0.05)]">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#0F2340]">
          Needs Attention
        </h3>

        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50 text-[14px] font-semibold text-red-500">
          3
        </span>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className={`rounded-[24px] border-l-4 p-6 ${
              alert.tone === "orange"
                ? "border-orange-500 bg-orange-50/60"
                : "border-red-500 bg-red-50/60"
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className={`mt-1 h-5 w-5 flex-shrink-0 ${
                  alert.tone === "orange" ? "text-orange-500" : "text-red-500"
                }`}
              />

              <div className="min-w-0 flex-1">
                <p className="text-[18px] font-semibold leading-6 text-[#0F2340]">
                  {alert.title}
                </p>

                <p className="mt-2 text-[15px] leading-6 text-gray-600">
                  {alert.text}
                </p>

                <button className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-[#E5EAF1] bg-white px-4 py-2.5 text-[15px] font-medium text-[#1B365D] transition hover:bg-[#F8FAFC]">
                  {alert.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 