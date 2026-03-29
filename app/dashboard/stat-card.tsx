import { LucideIcon, TrendingUp } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  subtext: string;
  growth: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
};

export default function StatCard({
  title,
  value,
  subtext,
  growth,
  icon: Icon,
  iconBg,
  iconColor,
}: StatCardProps) {
  return (
    <div className="rounded-[28px] border border-[#E9EDF3] bg-white p-7 shadow-[0_8px_24px_rgba(15,35,64,0.05)] transition hover:shadow-[0_12px_32px_rgba(15,35,64,0.08)]">
      <div className="mb-8 flex items-start justify-between">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconBg}`}
        >
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>

        <div className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-[14px] font-semibold text-green-700">
          <TrendingUp className="h-4 w-4" />
          {growth}
        </div>
      </div>

      <div className="text-[52px] font-semibold leading-none tracking-[-0.03em] text-[#0F2340]">
        {value}
      </div>

      <p className="mt-3 text-[17px] font-medium text-[#1B365D]">{title}</p>
      <p className="mt-2 text-[15px] font-normal text-gray-500">{subtext}</p>
    </div>
  );
}